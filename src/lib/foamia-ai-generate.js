/* Foamia AI: プロンプトから Scratch ブロックを組み立てる。
 * Foamia の AI チャット API (/__sai/chat) にブロック計画 (DSL) を JSON で生成させ、
 * 決定的なコンパイラで sb3 のブロックグラフに変換して現在のプロジェクトへ適用する。 */
const WORKER_BASE = 'https://foamia-ai.stpr.workers.dev';
const TOKEN_KEY = 'foamia-blocks-ai-client';

const getClientToken = () => {
    try {
        let token = localStorage.getItem(TOKEN_KEY);
        if (!token || !/^[a-zA-Z0-9_-]{16,128}$/.test(token)) {
            token = '';
            const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789_-';
            const buf = new Uint8Array(32);
            window.crypto.getRandomValues(buf);
            buf.forEach(b => {
                token += chars[b % chars.length];
            });
            localStorage.setItem(TOKEN_KEY, token);
        }
        return token;
    } catch (e) {
        return 'foamia-blocks-editor-client';
    }
};

const getAiIdentity = async () => {
    const fields = {clientToken: getClientToken()};
    try {
        const api = window.__foamiaAccountSession;
        if (api && typeof api.isAuthenticated === 'function' && api.isAuthenticated()) {
            await Promise.resolve(window.__foamiaAccountSessionReady);
            const session = await api.getChatSession(fields.clientToken);
            if (session && session.token) {
                fields.accountSession = String(session.token);
            }
        }
    } catch (e) { /* ゲストとして続行 */ }
    return fields;
};

const SYSTEM_PROMPT = [
    'あなたは Scratch (PenguinMod) のブロック計画を作るアシスタントです。',
    'ユーザーの要望を読み、次の DSL だけを使った JSON を 1 つだけ出力してください。説明文やコードフェンスは禁止です。',
    '',
    '出力形式: {"blocks":[ ブロックの配列 ]}',
    '使えるブロック (op と引数):',
    '- {"op":"when_flag"} 旗が押されたとき (プログラムの先頭に置く)',
    '- {"op":"when_clicked"} スプライトがクリックされたとき',
    '- {"op":"when_key","key":"space"} キーが押されたとき (key: space/up arrow/down arrow/left arrow/right arrow/a など)',
    '- {"op":"when_broadcast","msg":"名前"} メッセージを受け取ったとき',
    '- {"op":"broadcast","msg":"名前"} メッセージを送る',
    '- {"op":"move","steps":10} 歩動かす',
    '- {"op":"turn_right","deg":15} / {"op":"turn_left","deg":15} 回す',
    '- {"op":"goto","x":0,"y":0} x,y へ行く',
    '- {"op":"glide","secs":1,"x":0,"y":0} 秒で x,y へ滑らかに行く',
    '- {"op":"set_x","x":0} / {"op":"change_x","by":10} / {"op":"set_y","y":0} / {"op":"change_y","by":10}',
    '- {"op":"point","deg":90} 度に向ける',
    '- {"op":"if_on_edge_bounce"} 端に触れたら跳ね返る',
    '- {"op":"say","text":"こんにちは"} 吹き出しで話す',
    '- {"op":"say_secs","text":"やあ","secs":2} 秒間話す',
    '- {"op":"think","text":"うーん"} 考える吹き出し',
    '- {"op":"show"} / {"op":"hide"} 表示する / 隠す',
    '- {"op":"change_size","by":10} / {"op":"set_size","size":100} 大きさを変える',
    '- {"op":"change_effect","by":25} 色の効果を変える',
    '- {"op":"clear_effects"} 画像効果をなくす',
    '- {"op":"next_costume"} 次のコスチューム',
    '- {"op":"wait","secs":1} 秒待つ',
    '- {"op":"repeat","times":10,"body":[...]} 繰り返す (body にブロックの配列)',
    '- {"op":"forever","body":[...]} ずっと繰り返す',
    '- {"op":"if","cond":条件,"body":[...]} もし〜なら',
    '- {"op":"if_else","cond":条件,"body":[...],"else":[...]} もし〜なら/でなければ',
    '- {"op":"wait_until","cond":条件} 〜まで待つ',
    '- {"op":"repeat_until","cond":条件,"body":[...]} 〜まで繰り返す',
    '- {"op":"stop_all"} すべて止める',
    '- {"op":"pen_down"} / {"op":"pen_up"} / {"op":"pen_clear"} / {"op":"pen_stamp"} ペン',
    '- {"op":"pen_set_color","color":"#FF0000"} ペンの色を設定',
    '- {"op":"set_var","name":"スコア","value":0} 変数を設定',
    '- {"op":"change_var","name":"スコア","by":1} 変数を変える',
    '- {"op":"create_clone"} 自分のクローンを作る',
    '- {"op":"delete_clone"} クローンを削除する',
    '条件 (cond) に使えるもの:',
    '- {"kind":"touching_mouse"} マウスのポインターに触れた',
    '- {"kind":"touching_edge"} 端に触れた',
    '- {"kind":"key_pressed","key":"space"} キーが押された',
    '- {"kind":"gt","a":"x座標","b":"100"} a > b (a,b は数値か "x座標"/"y座標"/"向き" の文字列)',
    '- {"kind":"lt","a":"x座標","b":"100"} a < b',
    '- {"kind":"equals","a":"スコア","b":"10"} a = b',
    '',
    'ルール: プログラムは when_flag などのイベントから始めること。最大 40 ブロックまで。座標は x:-240〜240, y:-180〜180。',
    '例: {"blocks":[{"op":"when_flag"},{"op":"say_secs","text":"こんにちは！","secs":2},{"op":"repeat","times":4,"body":[{"op":"move","steps":50},{"op":"turn_right","deg":90}]}]}'
].join('\n');

const callSai = async (identity, model, userPrompt) => {
    const res = await fetch(`${WORKER_BASE}/__sai/chat`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            ...identity,
            model,
            stream: false,
            messages: [
                {role: 'system', content: SYSTEM_PROMPT},
                {role: 'user', content: String(userPrompt).slice(0, 1000)}
            ]
        }),
        cache: 'no-store',
        credentials: 'omit'
    });
    const data = await res.json().catch(() => null);
    if (!data || !data.ok) {
        const err = new Error((data && data.error) || 'AI_ERROR');
        err.fromWorker = Boolean(data && data.error);
        err.code = data && data.code;
        throw err;
    }
    return data;
};

const requestBlockPlan = async userPrompt => {
    const identity = await getAiIdentity();
    let data;
    if (identity.accountSession) {
        try {
            data = await callSai(identity, 'mini', userPrompt);
        } catch (e) {
            data = await callSai(identity, 'nano', userPrompt);
        }
    } else {
        data = await callSai(identity, 'nano', userPrompt);
    }
    const text = String(data.reply || '');
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start < 0 || end <= start) {
        throw new Error('PARSE');
    }
    let plan;
    try {
        plan = JSON.parse(text.slice(start, end + 1));
    } catch (e) {
        throw new Error('PARSE');
    }
    if (!plan || !Array.isArray(plan.blocks) || plan.blocks.length === 0) {
        throw new Error('PARSE');
    }
    return plan;
};

/* ---------- DSL -> sb3 ブロックグラフのコンパイラ ---------- */

let counter = 0;
const nid = () => {
    counter += 1;
    return `fb${counter.toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
};
const num = v => [1, [4, String(Number.isFinite(Number(v)) ? Number(v) : 0)]];
const posNum = v => [1, [5, String(Math.max(0, Number(v) || 0))]];
const txt = v => [1, [10, String(v == null ? '' : v)]];

const compilePlan = plan => {
    const blocks = {};
    const variables = {};
    const varIds = {};
    const broadcasts = {};
    const broadcastIds = {};
    let needsPen = false;

    const varId = name => {
        if (!varIds[name]) {
            varIds[name] = nid();
            variables[varIds[name]] = [name, 0];
        }
        return varIds[name];
    };
    const broadcastId = name => {
        if (!broadcastIds[name]) {
            broadcastIds[name] = nid();
            broadcasts[broadcastIds[name]] = name;
        }
        return broadcastIds[name];
    };

    const addBlock = (opcode, opts = {}) => {
        const id = nid();
        blocks[id] = {
            opcode,
            next: opts.next || null,
            parent: opts.parent || null,
            inputs: opts.inputs || {},
            fields: opts.fields || {},
            shadow: Boolean(opts.shadow),
            topLevel: Boolean(opts.topLevel),
            ...(opts.topLevel ? {x: opts.x || 40, y: opts.y || 40} : {})
        };
        return id;
    };
    const shadowBlock = (opcode, fieldName, fieldValue, parentId) => addBlock(opcode, {
        shadow: true,
        parent: parentId,
        fields: {[fieldName]: [fieldValue, null]}
    });

    const compileCond = (cond, parentId) => {
        if (!cond || typeof cond !== 'object') return null;
        switch (cond.kind) {
        case 'touching_mouse':
        case 'touching_edge': {
            const id = addBlock('sensing_touchingobject', {parent: parentId});
            const menu = shadowBlock('sensing_touchingobjectmenu', 'TOUCHINGOBJECTMENU',
                cond.kind === 'touching_edge' ? '_edge_' : '_mouse_', id);
            blocks[id].inputs = {TOUCHINGOBJECTMENU: [1, menu]};
            return id;
        }
        case 'key_pressed': {
            const id = addBlock('sensing_keypressed', {parent: parentId});
            const menu = shadowBlock('sensing_keyoptions', 'KEY_OPTION', String(cond.key || 'space'), id);
            blocks[id].inputs = {KEY_OPTION: [1, menu]};
            return id;
        }
        case 'gt':
        case 'lt':
        case 'equals': {
            const opcode = {gt: 'operator_gt', lt: 'operator_lt', equals: 'operator_equals'}[cond.kind];
            const id = addBlock(opcode, {parent: parentId});
            blocks[id].inputs = {OPERAND1: operand(cond.a, id), OPERAND2: operand(cond.b, id)};
            return id;
        }
        default:
            return null;
        }
    };
    const operand = (v, parentId) => {
        if (v === 'x座標') {
            const id = addBlock('motion_xposition', {parent: parentId});
            return [2, id];
        }
        if (v === 'y座標') {
            const id = addBlock('motion_yposition', {parent: parentId});
            return [2, id];
        }
        if (v === '向き') {
            const id = addBlock('motion_direction', {parent: parentId});
            return [2, id];
        }
        return txt(v);
    };

    const compileOne = (item, parentId) => {
        if (!item || typeof item !== 'object') return null;
        let id = null;
        switch (item.op) {
        case 'when_flag': id = addBlock('event_whenflagclicked', {parent: parentId}); break;
        case 'when_clicked': id = addBlock('event_whenthisspriteclicked', {parent: parentId}); break;
        case 'when_key':
            id = addBlock('event_whenkeypressed', {parent: parentId, fields: {KEY_OPTION: [String(item.key || 'space'), null]}});
            break;
        case 'when_broadcast': {
            const bid = broadcastId(String(item.msg || 'メッセージ'));
            id = addBlock('event_whenbroadcastreceived', {parent: parentId, fields: {BROADCAST_OPTION: [String(item.msg || 'メッセージ'), bid]}});
            break;
        }
        case 'broadcast': {
            const name = String(item.msg || 'メッセージ');
            id = addBlock('event_broadcast', {parent: parentId, inputs: {BROADCAST_INPUT: [1, [11, name, broadcastId(name)]]}});
            break;
        }
        case 'move': id = addBlock('motion_movesteps', {parent: parentId, inputs: {STEPS: num(item.steps)}}); break;
        case 'turn_right': id = addBlock('motion_turnright', {parent: parentId, inputs: {ANGLE: num(item.deg)}}); break;
        case 'turn_left': id = addBlock('motion_turnleft', {parent: parentId, inputs: {ANGLE: num(item.deg)}}); break;
        case 'goto': id = addBlock('motion_gotoxy', {parent: parentId, inputs: {X: num(item.x), Y: num(item.y)}}); break;
        case 'glide': id = addBlock('motion_glidesecstoxy', {parent: parentId, inputs: {SECS: posNum(item.secs == null ? 1 : item.secs), X: num(item.x), Y: num(item.y)}}); break;
        case 'set_x': id = addBlock('motion_setx', {parent: parentId, inputs: {X: num(item.x)}}); break;
        case 'change_x': id = addBlock('motion_changexby', {parent: parentId, inputs: {DX: num(item.by)}}); break;
        case 'set_y': id = addBlock('motion_sety', {parent: parentId, inputs: {Y: num(item.y)}}); break;
        case 'change_y': id = addBlock('motion_changeyby', {parent: parentId, inputs: {DY: num(item.by)}}); break;
        case 'point': id = addBlock('motion_pointindirection', {parent: parentId, inputs: {DIRECTION: num(item.deg)}}); break;
        case 'if_on_edge_bounce': id = addBlock('motion_ifonedgebounce', {parent: parentId}); break;
        case 'say': id = addBlock('looks_say', {parent: parentId, inputs: {MESSAGE: txt(item.text)}}); break;
        case 'say_secs': id = addBlock('looks_sayforsecs', {parent: parentId, inputs: {MESSAGE: txt(item.text), SECS: posNum(item.secs == null ? 2 : item.secs)}}); break;
        case 'think': id = addBlock('looks_think', {parent: parentId, inputs: {MESSAGE: txt(item.text)}}); break;
        case 'show': id = addBlock('looks_show', {parent: parentId}); break;
        case 'hide': id = addBlock('looks_hide', {parent: parentId}); break;
        case 'change_size': id = addBlock('looks_changesizeby', {parent: parentId, inputs: {CHANGE: num(item.by)}}); break;
        case 'set_size': id = addBlock('looks_setsizeto', {parent: parentId, inputs: {SIZE: num(item.size)}}); break;
        case 'change_effect': id = addBlock('looks_changeeffectby', {parent: parentId, fields: {EFFECT: ['COLOR', null]}, inputs: {CHANGE: num(item.by)}}); break;
        case 'clear_effects': id = addBlock('looks_cleareffects', {parent: parentId}); break;
        case 'next_costume': id = addBlock('looks_nextcostume', {parent: parentId}); break;
        case 'wait': id = addBlock('control_wait', {parent: parentId, inputs: {DURATION: posNum(item.secs == null ? 1 : item.secs)}}); break;
        case 'repeat': {
            id = addBlock('control_repeat', {parent: parentId, inputs: {TIMES: num(item.times == null ? 10 : item.times)}});
            const first = compileList(item.body || [], id);
            if (first) blocks[id].inputs.SUBSTACK = [2, first];
            break;
        }
        case 'forever': {
            id = addBlock('control_forever', {parent: parentId});
            const first = compileList(item.body || [], id);
            if (first) blocks[id].inputs.SUBSTACK = [2, first];
            break;
        }
        case 'if': {
            id = addBlock('control_if', {parent: parentId});
            const condId = compileCond(item.cond, id);
            if (condId) blocks[id].inputs.CONDITION = [2, condId];
            const first = compileList(item.body || [], id);
            if (first) blocks[id].inputs.SUBSTACK = [2, first];
            break;
        }
        case 'if_else': {
            id = addBlock('control_if_else', {parent: parentId});
            const condId = compileCond(item.cond, id);
            if (condId) blocks[id].inputs.CONDITION = [2, condId];
            const first = compileList(item.body || [], id);
            if (first) blocks[id].inputs.SUBSTACK = [2, first];
            const elseFirst = compileList(item.else || [], id);
            if (elseFirst) blocks[id].inputs.SUBSTACK2 = [2, elseFirst];
            break;
        }
        case 'wait_until': {
            id = addBlock('control_wait_until', {parent: parentId});
            const condId = compileCond(item.cond, id);
            if (condId) blocks[id].inputs.CONDITION = [2, condId];
            break;
        }
        case 'repeat_until': {
            id = addBlock('control_repeat_until', {parent: parentId});
            const condId = compileCond(item.cond, id);
            if (condId) blocks[id].inputs.CONDITION = [2, condId];
            const first = compileList(item.body || [], id);
            if (first) blocks[id].inputs.SUBSTACK = [2, first];
            break;
        }
        case 'stop_all': id = addBlock('control_stop', {parent: parentId, fields: {STOP_OPTION: ['all', null]}}); break;
        case 'pen_down': needsPen = true; id = addBlock('pen_penDown', {parent: parentId}); break;
        case 'pen_up': needsPen = true; id = addBlock('pen_penUp', {parent: parentId}); break;
        case 'pen_clear': needsPen = true; id = addBlock('pen_clear', {parent: parentId}); break;
        case 'pen_stamp': needsPen = true; id = addBlock('pen_stamp', {parent: parentId}); break;
        case 'pen_set_color':
            needsPen = true;
            id = addBlock('pen_setPenColorToColor', {parent: parentId, inputs: {COLOR: [1, [9, String(item.color || '#0F9D91')]]}});
            break;
        case 'set_var': {
            const name = String(item.name || '変数');
            id = addBlock('data_setvariableto', {parent: parentId, fields: {VARIABLE: [name, varId(name)]}, inputs: {VALUE: txt(item.value == null ? 0 : item.value)}});
            break;
        }
        case 'change_var': {
            const name = String(item.name || '変数');
            id = addBlock('data_changevariableby', {parent: parentId, fields: {VARIABLE: [name, varId(name)]}, inputs: {VALUE: num(item.by == null ? 1 : item.by)}});
            break;
        }
        case 'create_clone': {
            id = addBlock('control_create_clone_of', {parent: parentId});
            const menu = shadowBlock('control_create_clone_of_menu', 'CLONE_OPTION', '_myself_', id);
            blocks[id].inputs = {CLONE_OPTION: [1, menu]};
            break;
        }
        case 'delete_clone': id = addBlock('control_delete_this_clone', {parent: parentId}); break;
        default: return null;
        }
        return id;
    };

    const compileList = (list, containerId) => {
        let firstId = null;
        let prevId = null;
        for (const item of list) {
            const id = compileOne(item, prevId || containerId);
            if (!id) continue;
            if (!firstId) firstId = id;
            if (prevId) blocks[prevId].next = id;
            blocks[id].parent = prevId || containerId;
            prevId = id;
        }
        return firstId;
    };

    // トップレベル: イベントごとに独立したスクリプトとして配置する
    let y = 40;
    let current = null;
    let prev = null;
    const flush = () => {
        if (current) {
            blocks[current].topLevel = true;
            blocks[current].x = 40;
            blocks[current].y = y;
            y += 160;
            current = null;
            prev = null;
        }
    };
    for (const item of plan.blocks.slice(0, 60)) {
        const isHat = item && (item.op === 'when_flag' || item.op === 'when_clicked' || item.op === 'when_key' || item.op === 'when_broadcast');
        if (isHat) {
            flush();
            current = compileOne(item, null);
            prev = current;
        } else {
            if (!current) {
                current = compileOne({op: 'when_flag'}, null);
                prev = current;
            }
            const id = compileOne(item, prev);
            if (id) {
                if (prev) blocks[prev].next = id;
                blocks[id].parent = prev;
                prev = id;
            }
        }
    }
    flush();

    return {blocks, variables, broadcasts, extensions: needsPen ? ['pen'] : []};
};

const applyPlanToProject = async (vm, plan) => {
    const base = JSON.parse(vm.toJSON());
    const sprite = base.targets.find(t => !t.isStage) || base.targets[1];
    const stage = base.targets.find(t => t.isStage);
    if (!sprite) throw new Error('NO_SPRITE');
    const compiled = compilePlan(plan);
    sprite.blocks = compiled.blocks;
    sprite.variables = Object.assign({}, sprite.variables, compiled.variables);
    if (stage) {
        stage.broadcasts = Object.assign({}, stage.broadcasts, compiled.broadcasts);
    }
    base.extensions = Array.from(new Set([...(base.extensions || []), ...compiled.extensions]));
    await vm.loadProject(JSON.stringify(base));
};

export {requestBlockPlan, applyPlanToProject};
