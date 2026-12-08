/* eslint-disable max-len */
import React from 'react';
import {FormattedMessage} from 'react-intl';
import {APP_NAME} from '../../brand';

import musicIconURL from './music/music.png';
import musicInsetIconURL from './music/music-small.svg';

import penIconURL from './pen/pen.png';
import penInsetIconURL from './pen/pen-small.svg';

import videoSensingIconURL from './videoSensing/video-sensing.png';
import videoSensingInsetIconURL from './videoSensing/video-sensing-small.svg';

import text2speechIconURL from './text2speech/text2speech.png';
import text2speechInsetIconURL from './text2speech/text2speech-small.svg';

import translateIconURL from './translate/translate.png';
import translateInsetIconURL from './translate/translate-small.png';

import makeymakeyIconURL from './makeymakey/makeymakey.png';
import makeymakeyInsetIconURL from './makeymakey/makeymakey-small.svg';

import animatedTextIconURL from './penguinmod/extensions/text extension.png';
import animatedTextInsetIconURL from './penguinmod/extensions/text extension small.svg';

import microbitIconURL from './microbit/microbit.png';
import microbitInsetIconURL from './microbit/microbit-small.svg';
import microbitConnectionIconURL from './microbit/microbit-illustration.svg';
import microbitConnectionSmallIconURL from './microbit/microbit-small.svg';

import ev3IconURL from './ev3/ev3.png';
import ev3InsetIconURL from './ev3/ev3-small.svg';
import ev3ConnectionIconURL from './ev3/ev3-hub-illustration.svg';
import ev3ConnectionSmallIconURL from './ev3/ev3-small.svg';

import faceSensingIconURL from './faceSensing/thumb.png';

import wedo2IconURL from './wedo2/wedo.png'; // TODO: Rename file names to match variable/prop names?
import wedo2InsetIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionIconURL from './wedo2/wedo-illustration.svg';
import wedo2ConnectionSmallIconURL from './wedo2/wedo-small.svg';
import wedo2ConnectionTipIconURL from './wedo2/wedo-button-illustration.svg';

import boostIconURL from './boost/boost.png';
import boostInsetIconURL from './boost/boost-small.svg';
import boostConnectionIconURL from './boost/boost-illustration.svg';
import boostConnectionSmallIconURL from './boost/boost-small.svg';
import boostConnectionTipIconURL from './boost/boost-button-illustration.svg';

import gdxforIconURL from './gdxfor/gdxfor.png';
import gdxforInsetIconURL from './gdxfor/gdxfor-small.svg';
import gdxforConnectionIconURL from './gdxfor/gdxfor-illustration.svg';
import gdxforConnectionSmallIconURL from './gdxfor/gdxfor-small.svg';

// turbowarp & gallery icons
import twIcon from './tw/tw.svg';
import galleryIcon from './gallery/gallery.svg';
import customExtensionIcon from './custom/custom.svg';
import turbowarpIcon from './penguinmod/extensions/turbowarp_icon.svg';
import penguinmodLibraryExtensionIcon from './penguinmod/library.svg';
import sharkpoolGalleryIcon from './penguinmod/sharkpool-library.svg';

import ExtForgeIcon from './penguinmod/extforge.svg';

import filesExtensionIcon from './penguinmod/extensions/files.svg';
import jgTailgatingExtensionIcon from './penguinmod/extensions/tailgating.png';
import jgRuntimeExtensionIcon from './penguinmod/extensions/runtime.svg';
import jgPrismExtensionIcon from './penguinmod/extensions/prism.png';
import jgDebuggingIcon from './penguinmod/extensions/debugging.svg';

import jwProtoExtensionIcon from './penguinmod/extensions/proto.svg';
import jwUniteExtensionIcon from './penguinmod/extensions/Unite.png';

import jwStructsExtensionIcon from './penguinmod/extensions/ooplogo.png';

import jwArrayExtensionThumb from './penguinmod/extensions/jwArray.svg';
import jwTargetsExtensionThumb from './penguinmod/extensions/jwTargets.svg';
import jwNumExtensionThumb from './penguinmod/extensions/jwNum.svg';
import jwColorExtensionThumb from './penguinmod/extensions/jwColor.svg';
import jwVectorExtensionThumb from './penguinmod/extensions/jwVector.svg';
import jwLambdaExtensionThumb from './penguinmod/extensions/jwLambda.svg';
import jwScopeExtensionThumb from './penguinmod/extensions/jwScope.svg';
import jwXMLExtensionIcon from './penguinmod/extensions/jwXML.svg';
import jwPointerExtensionThumb from './penguinmod/extensions/jwPointer.svg';
import jwIntExtensionThumb from './penguinmod/extensions/jwInt.svg';

import iygPerlinNoiseExtensionIcon from './penguinmod/extensions/perlinnoisebanner.png';

// thank yo godslayerakp for makin pmCamera :good:
import pmCameraExtensionIcon from './penguinmod/extensions/pmcamera_thumbnail.png';

// cl waw
// import cloudlinkThumb from './penguinmod/extensions/cloudlinkThumb.png';
import cloudlinkIcon from './penguinmod/extensions/cloudlinkIcon.svg';

// thx jeremey
import canvasExtensionBanner from './penguinmod/extensions/CanvasExtensionMenu.png';
import canvasExtensionIcon from './penguinmod/extensions/CanvasSmall.png';

// griffpatch stuff that hopefully we can keep pls plsplspl !!S!
import griffpatchPhysicsThumb from './penguinmod/extensions/griffpatch_physics.png';
import griffpatchPhysicsIcon from './penguinmod/extensions/griffpatch_physicsIcon.svg';

import gp from './penguinmod/extensions/gamepad.svg';
import clippingblending from './penguinmod/extensions/clippingblending.svg';

import pointerlockThumb from './penguinmod/extensions/pointerlock.png';
import cursorThumb from './penguinmod/extensions/cursor.svg';

// LilyMakesThings 🙏
import lilyTempVariablesExtensionIcon from './penguinmod/orgtw/TempVariables2.svg';

// more icons so they arent just red when the extension color is not red
import gsaTempVariablesExtensionIcon from './penguinmod/extensions/tempvariables.svg';
import jgIframeExtensionIcon from './penguinmod/extensions/iframe.png';
import jgExtendedAudioExtensionIcon from './penguinmod/extensions/extendedaudio.png';
import jgScratchAuthExtensionIcon from './penguinmod/extensions/scratchauth2.svg';
import jgPermissionExtensionIcon from './penguinmod/extensions/permissions.png';
import jgCloneManagerExtensionIcon from './penguinmod/extensions/clonemanager.png';
import pmInlineBlocksExtensionIcon from './penguinmod/extensions/inlineblocks.png';
import jgPackagerApplicationsExtensionIcon from './penguinmod/extensions/packagedApplications.png';
import jgPackagerApplicationsInsetExtensionIcon from './penguinmod/extensions/packagedApplications_inset.png';
import spJSONExtensionIcon from './penguinmod/extensions/sp_json.svg';

// import jgTweeningExtensionIcon from './penguinmod/extensions/tween.png';
import jgsilvxrcatInterfacesExtensionIcon from './penguinmod/extensions/interfaces2.png';

// 3D MAN WTF
import jg3dExtensionIcon from './penguinmod/extensions/3d.png';
import jg3dInsetExtensionIcon from './penguinmod/extensions/3dicon.png';
import jg3dVrExtensionIcon from './penguinmod/extensions/3dVr.png';
import jg3dVrInsetExtensionIcon from './penguinmod/extensions/3dVr_Inset.png';
import fr3dPhysicsExtensionIcon from './penguinmod/extensions/3d_physics.png';
import fr3dPhysicsInsetExtensionIcon from './penguinmod/extensions/3d_physics_icon_sized.png';

// virtal realty
import jgVrExtensionIcon from './penguinmod/extensions/vr_extension.png';

import theshovelCustomStylesIcon from './penguinmod/orgtw/CustomStyles.svg';
import theshovelCanvasEffectsIcon from './penguinmod/extensions/canvas_effects.svg';
import theshovelLzCompressIcon from './penguinmod/orgtw/lz-compress2.svg';
import theshovelColorPickerIcon from './penguinmod/orgtw/ColorPicker.svg';

// sharkpool
import sharkpoolPrintingIcon from './penguinmod/extensions/printing.svg';
import sharkpoolTuneIcon from './penguinmod/extensions/tuneShark.svg';
import sharkpoolMBPIcon from './penguinmod/extensions/myBlocksPlus.svg';
import sharkpoolBCIcon from './penguinmod/extensions/BetterComments.svg';
import sharkpoolPEIcon from './penguinmod/extensions/particleEngine.svg';
import jgScriptsExtensionIcon from './penguinmod/extensions/scripts.svg';
import sharkpoolLooksExpandedIcon from './penguinmod/extensions/looksExpanded.svg';
import spTurboSkinsIcon from './penguinmod/extensions/turboSkins.svg';
import spFontManagerIcon from './penguinmod/extensions/fontManager.svg';
import spSoundWaveIcon from './penguinmod/extensions/soundWaves.svg';
import spTempVarsIcon from './penguinmod/extensions/sp_tempVars.svg';

// events
import jgStorageExtensionIcon from './penguinmod/extensions/storage.png';
import jgTimersExtensionIcon from './penguinmod/extensions/multipletimers.png';
import jgAdvancedTextExtensionIcon from './penguinmod/extensions/advancedtext.png';

import jgJavascriptExtensionIcon from './penguinmod/extensions/javascript.png';
import jgPathfindingExtensionIcon from './penguinmod/extensions/pathfinding.png';
import jgAnimationExtensionIcon from './penguinmod/extensions/animation.png';

// category expansions
import pmMotionExpansionExtensionIcon from './penguinmod/extensions/motion_expanded.png';
import pmEventsExpansionExtensionIcon from './penguinmod/extensions/events_expanded.png';
import pmControlsExpansionExtensionIcon from './penguinmod/extensions/controls_expanded.png';
import pmSensingExpansionExtensionIcon from './penguinmod/extensions/sensing_expanded.png';
import pmOperatorsExpansionExtensionIcon from './penguinmod/extensions/operators_expanded.png';

/*
    Deprecated Thumbnails, uncomment if useful again
import turboBuilderIcon from './penguinmod/turbobuilder.png';
import turboBuilderDevIcon from './penguinmod/turbobuilder-dev.png';

import silvxrcatOddMessagesExtensionIcon from './penguinmod/extensions/oddmessages.svg';
import gsaColorUtilExtensionIcon from './penguinmod/extensions/colorutil.png';
import jgJSONExtensionIcon from './penguinmod/extensions/json.png';
*/

// default icon if one is not made yet...
import defaultExtensionIcon from './penguinmod/extensions/placeholder.png';

const urlParams = new URLSearchParams(location.search);
const IsLocal = String(window.location.href).startsWith(`http://localhost:`);
const IsLiveTests = urlParams.has('livetests');

const menuItems = [
    {
        name: (
            <FormattedMessage
                defaultMessage="Music"
                description="Name for the 'Music' extension"
                id="gui.extension.music.name"
            />
        ),
        extensionId: 'music',
        iconURL: musicIconURL,
        insetIconURL: musicInsetIconURL,
        customInsetColor: '#CF63CF',
        tags: ['scratch', 'noisemaker'],
        description: (
            <FormattedMessage
                defaultMessage="Play instruments and drums."
                description="Description for the 'Music' extension"
                id="gui.extension.music.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Pen"
                description="Name for the 'Pen' extension"
                id="gui.extension.pen.name"
            />
        ),
        extensionId: 'pen',
        iconURL: penIconURL,
        insetIconURL: penInsetIconURL,
        tags: ['scratch', 'graphics'],
        description: (
            <FormattedMessage
                defaultMessage="Draw with your sprites."
                description="Description for the 'Pen' extension"
                id="gui.extension.pen.description"
            />
        ),
        featured: true
    },
    {
        name: 'Pen+',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/ObviousAlexC/PenPlus.js',
        tags: ['categoryexpansion', 'graphics'],
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/ObviousAlexC/PenPlus.svg',
        description: 'An extension to the Pen category! Adds blocks for drawing triangles using textures and tints, drawing images and editing their pixels, etc.',
        featured: true,
        extDeveloper: 'pinksheep2917'
    },
    {
        name: 'Animated Text',
        extensionId: 'text',
        iconURL: animatedTextIconURL,
        insetIconURL: animatedTextInsetIconURL,
        customInsetColor: '#9A66FF',
        tags: ['scratch'],
        description: 'Bring words to life.',
        featured: true
    },
    {
        name: 'Iris Text',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/iris-text.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/iris-text.avif',
        tags: ['penguinmod', 'graphics'],
        description: 'A heavily-expanded text engine loosely based on Animated Text! Adds support for rich text, per-character control, and more!',
        extDeveloper: 'Gen1xLol',
        isNew: true,
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Video Sensing"
                description="Name for the 'Video Sensing' extension"
                id="gui.extension.videosensing.name"
            />
        ),
        extensionId: 'videoSensing',
        iconURL: videoSensingIconURL,
        insetIconURL: videoSensingInsetIconURL,
        customInsetColor: '#74BDDC',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Sense motion with the camera."
                description="Description for the 'Video Sensing' extension"
                id="gui.extension.videosensing.description"
            />
        ),
        featured: true
    },
    {
        name: 'Face Sensing',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/lab/face-sensing.js',
        iconURL: faceSensingIconURL,
        tags: ['scratch'],
        description: 'Sense faces with the camera.',
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Text to Speech"
                description="Name for the Text to Speech extension"
                id="gui.extension.text2speech.name"
            />
        ),
        extensionId: 'text2speech',
        collaborator: 'Amazon Web Services',
        credits: 'Google TTS',
        iconURL: text2speechIconURL,
        insetIconURL: text2speechInsetIconURL,
        customInsetColor: '#9966FF',
        tags: ['scratch', 'noisemaker'],
        description: (
            <FormattedMessage
                defaultMessage="Make your projects talk."
                description="Description for the Text to speech extension"
                id="gui.extension.text2speech.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Translate"
                description="Name for the Translate extension"
                id="gui.extension.translate.name"
            />
        ),
        extensionId: 'translate',
        collaborator: 'Google',
        iconURL: translateIconURL,
        insetIconURL: translateInsetIconURL,
        customInsetColor: '#5CB1D6',
        tags: ['scratch'],
        description: (
            <FormattedMessage
                defaultMessage="Translate text into many languages."
                description="Description for the Translate extension"
                id="gui.extension.translate.description"
            />
        ),
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: 'Makey Makey',
        extensionId: 'makeymakey',
        collaborator: 'JoyLabz',
        iconURL: makeymakeyIconURL,
        insetIconURL: makeymakeyInsetIconURL,
        customInsetColor: '#E64D00',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Make anything into a key."
                description="Description for the 'Makey Makey' extension"
                id="gui.extension.makeymakey.description"
            />
        ),
        featured: true
    },
    {
        name: 'Stage Camera',
        extensionId: 'pmCamera',
        iconURL: pmCameraExtensionIcon,
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                defaultMessage="Allows the camera to move around anywhere on the stage."
                description="The description for the PenguinMod Camera extension."
                id="pm.extension.camera.description"
            />
        ),
        credits: 'Inspired by⠀⠀⠀⠀⠀⠀ DT-is-not-available',
        featured: true
    },
    {
        name: 'Resolution',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/Resolution.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/Resolution.svg',
        tags: ['penguinmod', 'graphics'],
        description: 'Provides utility blocks that simplify the creation of projects with dynamic resolution support.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'Files',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Files-Expanded.js',
        extDeveloper: 'SharkPool',
        iconURL: filesExtensionIcon,
        tags: ['turbowarp', 'datamgmt'],
        description: 'Blocks for reading, editing, & creating files & folders.',
        featured: true
    },
    {
        name: 'Zip',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CST1229/zip.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/CST1229/zip.svg',
        insetIconURL: turbowarpIcon,
        tags: ['turbowarp', 'datamgmt'],
        description: 'Create and edit .zip format files, including .sb3 files.',
        twDeveloper: 'CST1229',
        featured: true
    },
    {
        name: 'Sound Systems',
        extensionId: 'jgExtendedAudio',
        iconURL: jgExtendedAudioExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion', 'noisemaker'],
        description: 'An audio grouping system for more intensive audio work.',
        featured: true
    },
    {
        name: 'Tune Shark V3',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Tune-Shark-V3.js',
        iconURL: sharkpoolTuneIcon,
        tags: ['penguinmod', 'categoryexpansion', 'noisemaker'],
        description: 'Advanced audio engine with complex sound control, multiple audio effects and more!',
        extDeveloper: 'SharkPool',
        featured: true
    },
    {
        name: 'Sound Waves',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/SharkPool/Sound-Waves.js',
        iconURL: spSoundWaveIcon,
        tags: ['penguinmod', 'noisemaker'],
        description: 'Make sounds with oscillators!',
        extDeveloper: 'SharkPool',
        featured: true
    },
    {
        name: 'Beat Sync',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/beat_sync.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/beat_sync.avif',
        tags: ['penguinmod'],
        description: 'An extension designed to let you sync anything in your project to a musical beat, with incredible precision.',
        extDeveloper: 'Gen1xLol',
        featured: true
    },
        {
        name: 'Motion Expansion',
        extensionId: 'pmMotionExpansion',
        iconURL: pmMotionExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More small motion blocks for movement or collision.',
        featured: true,
        credits: 'Some blocks from NexusKitten'
    },
    {
        name: 'Looks Expanded',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Looks-Expanded.js',
        iconURL: sharkpoolLooksExpandedIcon,
        tags: ['penguinmod', 'categoryexpansion', 'graphics'],
        description: 'Expansion of the Looks Category.',
        extDeveloper: 'SharkPool, CST1229',
        featured: true
    },
    {
        name: 'Events Expansion',
        extensionId: 'pmEventsExpansion',
        iconURL: pmEventsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More events for sending & receiving information, notifing specific sprites or better control when things should happen.',
        featured: true,
        credits: 'Some blocks from LilyMakesThings'
    },
    {
        name: 'Controls Expansion',
        extensionId: 'pmControlsExpansion',
        iconURL: pmControlsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'More control blocks for animations, complex systems or cleaner one-time use blocks.',
        featured: true,
        credits: '"new thread" by CubesterYT, CST1229, SharkPool'
    },
    {
        name: 'Sensing Expansion',
        extensionId: 'pmSensingExpansion',
        iconURL: pmSensingExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: "More sensing blocks for specific use cases or interacting with the user's device.",
        credits: 'Some blocks from SharkPool-SP',
        featured: true
    },
    {
        name: 'Operators Expansion',
        extensionId: 'pmOperatorsExpansion',
        iconURL: pmOperatorsExpansionExtensionIcon,
        tags: ['penguinmod', 'categoryexpansion', 'math'],
        description: 'More operators like nand, nor, character code to character, reading multiple lined text line by line, etc.',
        featured: true
    },
    {
        name: 'My Blocks+',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/My-Blocks-Plus.js',
        iconURL: sharkpoolMBPIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'Create private or global custom blocks with custom inputs, colors, and more!',
        extDeveloper: 'SharkPool, CST1229, 0znzw',
        featured: true
    },
    {
        name: 'Better Comments',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Better-Comments.js',
        iconURL: sharkpoolBCIcon,
        tags: ['penguinmod', 'categoryexpansion'],
        description: 'Better Comments with Customization and Markdown support',
        extDeveloper: 'SharkPool',
        featured: true
    },
    {
        name: 'Particle Engine',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Particle-Engine.js',
        iconURL: sharkpoolPEIcon,
        tags: ['penguinmod', 'graphics'],
        description: 'Create powerful Particle Engines without Clones',
        extDeveloper: 'SharkPool',
        featured: true
    },
    {
        name: 'Custom Styles',
        extensionId: 'shovelcss',
        iconURL: theshovelCustomStylesIcon,
        tags: ['penguinmod', 'graphics'],
        description: 'Customize the appearance of variable monitors and prompts in your project.',
        extDeveloper: 'TheShovel',
        featured: true
    },
    {
        name: 'Physics',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/box2d.js',
        tags: ['turbowarp'],
        extDeveloper: 'griffpatch',
        iconURL: griffpatchPhysicsThumb,
        insetIconURL: griffpatchPhysicsIcon,
        description: 'Box2D Physics extension created by Griffpatch.',
        customInsetColor: '#D9F0FF',
        featured: true
    },
    {
        name: 'ODE',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/NishiOwO/ode.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/NishiOwO/ode.svg',
        tags: ['penguinmod', '3d'],
        description: '3D physics using ODE.',
        extDeveloper: 'NishiOwO',
        isNew: true,
        featured: true
    },
    {
        name: 'Tweening',
        extensionId: 'jgTween',
        credits: 'easings.net, Arrow & GarboMuffin',
        description: 'Smoothly animating values using different easing functions and directions.',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/JeremyGamer13/tween.svg',
        tags: ['penguinmod'],
        featured: true
    },
    {
        name: 'Tailgating',
        extensionId: 'jgTailgating',
        description: 'Have sprites & clones follow behind other sprites & clones by an offset, like RPG party members.',
        iconURL: jgTailgatingExtensionIcon,
        tags: ['penguinmod'],
        featured: true
    },
    {
        name: 'Tile Grids',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/SharkPool/Tile-Grids.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/SharkPool/Tile-Grids.svg',
        tags: ['penguinmod'],
        description: 'Place sprites on grids.',
        extDeveloper: 'SharkPool-SP',
        featured: true
    },
    {
        name: 'Canvas Effects',
        extensionId: 'theshovelcanvaseffects',
        iconURL: theshovelCanvasEffectsIcon,
        tags: ['penguinmod', 'graphics'],
        description: 'Apply visual effects to the entire stage.',
        extDeveloper: 'TheShovel',
        credits: 'SharkPool',
        featured: true
    },
    {
        name: 'Lighting',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/lighting.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/lighting.avif',
        tags: ['penguinmod', 'graphics'],
        description: 'A fast, powerful and easy-to-use lighting engine powered by WebGL!',
        extDeveloper: 'Gen1xLol',
        isNew: true,
        featured: true
    },
    {
        name: 'Clones+',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/ClonesPlus.js',
        tags: ['turbowarp', 'categoryexpansion'],
        iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/Lily/ClonesPlus.svg',
        insetIconURL: turbowarpIcon,
        description: "Expansion of Scratch's clone features.",
        featured: true,
        twDeveloper: 'LilyMakesThings'
    },
    {
        name: 'Turbo Skins',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Turbo-Skins.js',
        tags: ['penguinmod', 'graphics'],
        iconURL: spTurboSkinsIcon,
        description: 'Display sprites with various images or costumes and control their hitboxes',
        extraLabels: [
            {
                name: "Inspired by",
                value: "\"Skins\" by LilyMakesThings"
            }
        ],
        featured: true,
        credits: 'SharkPool'
    },
    {
        name: 'Multiple Timers',
        extensionId: 'jgTimers',
        iconURL: jgTimersExtensionIcon,
        tags: ['penguinmod'],
        description: 'Create different timers you can control seperately.',
        eventSubmittor: 'Arrow',
        featured: true
    },
    {
        name: 'Temporary Variables',
        extensionId: 'tempVars',
        iconURL: gsaTempVariablesExtensionIcon,
        tags: ['penguinmod'],
        description: 'Create temporary variables for use in one block stack.',
        featured: true
    },
    {
        name: 'SharkPool\'s Temporary Variables',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/Temporary-Variables.js',
        iconURL: spTempVarsIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Create temporary runtime, threaded, sprite & scoped variables.',
        featured: true
    },
    {
        name: 'TurboWarp Temporary Variables',
        extensionId: 'lmsTempVars2',
        iconURL: lilyTempVariablesExtensionIcon,
        tags: ['turbowarp'],
        description: 'Create disposable runtime or thread variables.',
        insetIconURL: turbowarpIcon,
        credits: 'LilyMakesThings',
        featured: true
    },
    {
        name: 'Swift JSON',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/sharkpool/SharkPools-Extensions/extension-code/JSON-Array.js',
        iconURL: spJSONExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        extDeveloper: 'SharkPool',
        description: 'FAST Extension for handling JSON objects and arrays efficiently. Recommended if you are heavily using JSON several times in a project.',
        featured: true
    },
    {
        name: 'Runtime Modifications',
        extensionId: 'jgRuntime',
        tags: ['penguinmod'],
        iconURL: jgRuntimeExtensionIcon,
        description: 'Blocks for updating Scratch objects like the stage and sprites.',
        credits: 'TheShovel, showierdata9978, SharkPool',
        featured: true
    },
    {
        name: 'Font Manager',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/SharkPool/Font-Manager.js',
        iconURL: spFontManagerIcon,
        tags: ['penguinmod', 'graphics'],
        description: 'Manage, create, and delete fonts.',
        credits: 'SharkPool, Ashimee',
        featured: true
    },
    {
        name: 'Storage',
        extensionId: 'jgStorage',
        iconURL: jgStorageExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data after PenguinMod has already been closed out. Basic Server Storage is also included.',
        eventSubmittor: 'Fir & silvxrcat',
        featured: true
    },
    {
        name: 'HTTP',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/godslayerakp/http.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/godslayerakp/http.svg',
        insetIconURL: turbowarpIcon,
        tags: ['turbowarp'],
        description: 'Comprehensive extension for interacting with external websites.',
        featured: true,
        internetConnectionRequired: true,
        customInsetColor: '#ff4d4d'
    },
    {
        name: 'CloudLink',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MikeDev101/cloudlink.js',
        tags: ['turbowarp', 'penguinmod'],
        insetIconURL: cloudlinkIcon,
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MikeDev101/cloudlink.svg',
        description: 'A powerful WebSocket extension for Scratch.',
        featured: true,
        extDeveloper: 'MikeDev',
        internetConnectionRequired: true
    },
    {
        name: 'Scripts',
        extensionId: 'jgScripts',
        iconURL: jgScriptsExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Create compiled scripts with blocks while the project is running.',
        featured: true
    },
    {
        name: 'Pang API',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/SammerLOL/pangapi.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/SammerLOL/pangapi.avif',
        tags: ['penguinmod'],
        description: 'Fetch information from the PenguinMod API.',
        extDeveloper: 'oc9x97, Ianyourgod',
        featured: true
    },
    {
        name: '3D Math',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/ObviousAlexC/3DMath.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/ObviousAlexC/3DMath.svg',
        tags: ['penguinmod', '3d', 'graphics', 'math'],
        description: 'A handful of utilities for making your own sprite-based 3D engine.',
        extDeveloper: 'pinksheep2917',
        featured: true
    },
    {
        name: 'Random Utilities',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/random_utils.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/randomutils.avif',
        tags: ['penguinmod'],
        description: 'Many blocks related to generating random values, including seed-based number generation, true number generation, UUID\'s, random strings, etc.',
        extDeveloper: 'G1nX',
        featured: true
    },
    {
        name: 'LZ Compress',
        extensionId: 'shovellzcompresss',
        iconURL: theshovelLzCompressIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Compress and decompress text using lz-string.',
        extDeveloper: 'TheShovel',
        featured: true
    },
    {
        name: 'Prism',
        extensionId: 'jgPrism',
        tags: ['penguinmod', 'datamgmt'],
        iconURL: jgPrismExtensionIcon,
        description: 'Blocks for specific use-cases or major convenience.',
        featured: true
    },
    {
        name: 'HTML iframe Elements',
        extensionId: 'jgIframe',
        iconURL: jgIframeExtensionIcon,
        tags: ['penguinmod'],
        description: 'Blocks to place and move around frames that contain HTML content or websites.',
        featured: true,
        internetConnectionRequired: true
    },
    {
        name: 'Color Picker',
        extensionId: 'shovelColorPicker',
        iconURL: theshovelColorPickerIcon,
        tags: ['penguinmod'],
        description: 'Allow the user to choose a color using the built-in color picker, so you don\'t need to make your own.',
        extDeveloper: 'TheShovel',
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Labels"
                description="Name of Proto extension"
                id="jwProto.jwProtoExtension.name"
            />
        ),
        extensionId: 'jwProto',
        iconURL: jwProtoExtensionIcon,
        tags: ['penguinmod'],
        description: (
            <FormattedMessage
                // change this back if you update the extension to have more things
                defaultMessage="Labelling and Placeholders."
                description="Description of Proto extension"
                id="jwProto.jwProtoExtension.description"
            />
        ),
        featured: true
    },
    {
        name: (
            <FormattedMessage
                defaultMessage="Perlin Noise"
                description="Name of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.name"
            />
        ),
        extensionId: 'iygPerlin',
        tags: ['penguinmod'],
        iconURL: iygPerlinNoiseExtensionIcon,
        description: (
            <FormattedMessage
                defaultMessage="Blocks for generating and using Perlin noise. Good for generating terrain, clouds, and other things."
                description="Description of perlin noise extension"
                id="iygPerlin.iygPerlinExtension.description"
            />
        ),
        featured: true
    },
    {
        name: 'GamePad',
        extensionId: 'Gamepad',
        tags: ['turbowarp', 'hardware'],
        insetIconURL: turbowarpIcon,
        twDeveloper: 'GarboMuffin',
        iconURL: gp,
        description: (
            <FormattedMessage
                defaultMessage="Directly access gamepads instead of just mapping buttons to keys."
                description="Description for the 'GamePad' extension"
                id="GamepadExtension.GamepadExtension.description"
            />
        ),
        featured: true
    },
    {
        name: 'Printing',
        tags: ['penguinmod', 'hardware'],
        extensionId: 'sharkpoolPrinting',
        iconURL: sharkpoolPrintingIcon,
        description: 'Allows you to show a dialog for printing text, images, and custom HTML to a printer.',
        featured: true
    },
    {
        name: 'Clipping and Blending',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Xeltalliv/clippingblending.js',
        iconURL: clippingblending,
        tags: ['turbowarp', 'graphics'],
        insetIconURL: turbowarpIcon,
        description: 'Clipping outside of a specified rectangular area and additive color blending.',
        featured: true,
        twDeveloper: 'Vadik1'
    },
    {
        name: 'Pointer Lock',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/pointerlock.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
        iconURL: pointerlockThumb,
        description: (
            <FormattedMessage
                defaultMessage="A extension to lock the mouse cursor in the stage."
                description="Scratch utilities"
                id="gui.extension.pointerlock.description"
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
        name: 'Mouse Cursor',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/cursor.js',
        tags: ['turbowarp'],
        insetIconURL: turbowarpIcon,
        iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/cursor.png',
        description: (
            <FormattedMessage
                defaultMessage="A extension to change what the mouse cursor looks like on the stage."
                description="Scratch utilities"
                id="gui.extension.MouseCursor.description"
            />
        ),
        featured: true,
        internetConnectionRequired: false,
        twDeveloper: 'GarboMuffin'
    },
    {
        name: 'Scratch Authentication',
        extensionId: 'jgScratchAuthenticate',
        iconURL: jgScratchAuthExtensionIcon,
        tags: ['penguinmod'],
        description: "Interact with Scratch Authentication to prove the player is a real scratch user.",
        featured: true
    },
    {
        name: 'JavaScript',
        extensionId: 'SPjavascriptV2',
        iconURL: jgJavascriptExtensionIcon,
        tags: ['penguinmod', 'programminglanguage'],
        description: 'Run your own custom code written in JavaScript!',
        featured: true
    },
    {
        name: 'Arrays',
        extensionId: 'jwArray',
        iconURL: jwArrayExtensionThumb,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose arrays.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Array Buffers',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/AndrewGaming587/agBuffer.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/AndrewGaming587/agBuffer.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Read, parse, and write raw data efficiently using Array Buffers',
        extDeveloper: 'AndrewScripter587',
        isNew: true,
        featured: true
    },
    {
        name: 'Objects',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/dogeiscutObject.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/dogeiscutObject.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store data efficiently in multi-purpose objects.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'Sets',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/dogeiscutSet.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/dogeiscutSet.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Store non-repeating, unordered data super efficiently in sets.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'XML',
        extensionId: 'jwXML',
        iconURL: jwXMLExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Creating, parsing and modifying XML data.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Targets',
        extensionId: 'jwTargets',
        iconURL: jwTargetsExtensionThumb,
        tags: ['penguinmod'],
        description: 'Direct access to sprites and their clones.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Infinity',
        extensionId: 'jwNum',
        iconURL: jwNumExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Advanced number type capable of really big numbers.',
        extDeveloper: 'jwklong',
        credits: 'Naruyoko for ExpantaNum.js',
        featured: true
    },
    {
        name: 'Color',
        extensionId: 'jwColor',
        iconURL: jwColorExtensionThumb,
        tags: ['penguinmod', 'graphics'],
        description: 'Utilities for anything involving colors.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Vector',
        extensionId: 'jwVector',
        iconURL: jwVectorExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Vector type for calculating with X and Y coordinates.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: '3D Vectors & Quaternions',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Div/divVecQuat.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Div/divVecQuat.svg',
        tags: ['penguinmod', '3d', 'datamgmt', 'math'],
        description: 'Perform 3D Math and Rotations with Vectors and Quaternions',
        extDeveloper: 'Dicuo',
        isNew: true,
        featured: true
    },
    {
        name: 'Lambda',
        extensionId: 'jwLambda',
        iconURL: jwLambdaExtensionThumb,
        tags: ['penguinmod'],
        description: 'Create anonymous functions with arguments and execute them.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Scope',
        extensionId: 'jwScope',
        iconURL: jwScopeExtensionThumb,
        tags: ['penguinmod'],
        description: 'Temporary variables based on block stack. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Pointers',
        extensionId: 'jwPointer',
        iconURL: jwPointerExtensionThumb,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Define references to values. (extra blocks if used with Array extension)',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Integers',
        extensionId: 'jwInt',
        iconURL: jwIntExtensionThumb,
        tags: ['penguinmod', 'math'],
        description: 'Large integers with zero precision loss.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'Iterators',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Div/divIterators.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Div/divIterators.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Transform and iterate over different types of collections and more.',
        extDeveloper: 'Dicuo',
        featured: true
    },
    {
        name: 'Regular Expressions',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/dogeiscutRegularExpressions.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/dogeiscutRegularExpressions.svg',
        tags: ['penguinmod'],
        description: 'Create, modify, filter, and more with the new regular expression type.',
        extDeveloper: 'DogeisCut',
        featured: true
    },
    {
        name: 'Date Format',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/ddededodediamante/dateFormatV2.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/ddededodediamante/dateFormat.svg',
        tags: ['penguinmod', 'datamgmt'],
        description: 'Manage, format and compare dates.',
        extDeveloper: 'ddededodediamante',
        featured: true
    },
    {
        name: 'Device Motion',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/gaimerI17/DeviceMotion.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/gaimerI17/DeviceMotion.avif',
        tags: ['penguinmod', 'hardware'],
        description: 'Use Device Motion API to get rotation or movement of the device. Works best on mobile devices.',
        extDeveloper: 'gaimerI',
        featured: true
    },
    {
        name: 'MIDI Controller',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/electricfuzzball_pm/MIDI.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/electricfuzzball_pm/MIDI.svg',
        tags: ['penguinmod', 'hardware'],
        description: 'Use a MIDI keyboard to interact with projects!',
        extDeveloper: 'FloppyDisk-OSC',
        featured: true
    },
    {
        name: 'micro:bit',
        extensionId: 'microbit',
        collaborator: 'micro:bit',
        iconURL: microbitIconURL,
        insetIconURL: microbitInsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Connect your projects with the world."
                description="Description for the 'micro:bit' extension"
                id="gui.extension.microbit.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: microbitConnectionIconURL,
        connectionSmallIconURL: microbitConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their micro:bit."
                id="gui.extension.microbit.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/microbit'
    },
    {
        name: 'LEGO MINDSTORMS EV3',
        extensionId: 'ev3',
        collaborator: 'LEGO',
        iconURL: ev3IconURL,
        insetIconURL: ev3InsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Build interactive robots and more."
                description="Description for the 'LEGO MINDSTORMS EV3' extension"
                id="gui.extension.ev3.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: ev3ConnectionIconURL,
        connectionSmallIconURL: ev3ConnectionSmallIconURL,
        customInsetColor: '#FFBF00',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting. Make sure the pin on your EV3 is set to 1234."
                description="Message to help people connect to their EV3. Must note the PIN should be 1234."
                id="gui.extension.ev3.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/ev3'
    },
    {
        name: 'LEGO BOOST',
        extensionId: 'boost',
        collaborator: 'LEGO',
        iconURL: boostIconURL,
        insetIconURL: boostInsetIconURL,
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Bring robotic creations to life."
                description="Description for the 'LEGO BOOST' extension"
                id="gui.extension.boost.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: boostConnectionIconURL,
        connectionSmallIconURL: boostConnectionSmallIconURL,
        connectionTipIconURL: boostConnectionTipIconURL,
        customInsetColor: '#FFAB19',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their BOOST."
                id="gui.extension.boost.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/boost'
    },
    {
        name: 'LEGO Education WeDo 2.0',
        extensionId: 'wedo2',
        collaborator: 'LEGO',
        iconURL: wedo2IconURL,
        insetIconURL: wedo2InsetIconURL,
        description: (
            <FormattedMessage
                defaultMessage="Build with motors and sensors."
                description="Description for the 'LEGO WeDo 2.0' extension"
                id="gui.extension.wedo2.description"
            />
        ),
        featured: true,
        disabled: false,
        tags: ['scratch', 'hardware'],
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: true,
        connectionIconURL: wedo2ConnectionIconURL,
        connectionSmallIconURL: wedo2ConnectionSmallIconURL,
        connectionTipIconURL: wedo2ConnectionTipIconURL,
        customInsetColor: '#FF6680',
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their WeDo."
                id="gui.extension.wedo2.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/wedo'
    },
    {
        name: 'Go Direct Force & Acceleration',
        extensionId: 'gdxfor',
        collaborator: 'Vernier',
        iconURL: gdxforIconURL,
        insetIconURL: gdxforInsetIconURL,
        customInsetColor: '#4C97FF',
        tags: ['scratch', 'hardware'],
        description: (
            <FormattedMessage
                defaultMessage="Sense push, pull, motion, and spin."
                description="Description for the Vernier Go Direct Force and Acceleration sensor extension"
                id="gui.extension.gdxfor.description"
            />
        ),
        featured: true,
        disabled: false,
        bluetoothRequired: true,
        internetConnectionRequired: true,
        launchPeripheralConnectionFlow: true,
        useAutoScan: false,
        connectionIconURL: gdxforConnectionIconURL,
        connectionSmallIconURL: gdxforConnectionSmallIconURL,
        connectingMessage: (
            <FormattedMessage
                defaultMessage="Connecting"
                description="Message to help people connect to their force and acceleration sensor."
                id="gui.extension.gdxfor.connectingMessage"
            />
        ),
        helpLink: 'https://scratch.mit.edu/vernier'
    },
        {
        name: (
            <FormattedMessage
                defaultMessage="TurboWarp Extension Gallery"
                description="Name of extensions.turbowarp.org in extension library"
                id="tw.extensionGallery.name"
                values={{
                    APP_NAME: "TurboWarp"
                }}
            />
        ),
        href: 'https://extensions.turbowarp.org/',
        extensionId: 'special_turbowarpExtensionLibrary',
        iconURL: galleryIcon,
        description: (
            <FormattedMessage
                // eslint-disable-next-line max-len
                defaultMessage="We list many TurboWarp extensions here for convenience, but you can find even more on extensions.turbowarp.org."
                description="Description of extensions.turbowarp.org in extension library"
                id="tw.extensionGallery.description"
            />
        ),
        tags: ['tw', 'turbowarp', 'library'],
        featured: true
    },
    {
        name: 'SharkPool\'s Extension Collection',
        href: 'https://sharkpool-sp.github.io/SharkPools-Extensions/?originPM=true',
        extensionId: 'special_sharkpoolExtensionLibrary',
        iconURL: sharkpoolGalleryIcon,
        description: 'Tons of extensions created by SharkPool.\n\nClick on an extension while this menu is open to add it to your project.',
        credits: 'Listed in the site',
        tags: ['library'],
        featured: true
    },{
        // not really an extension, but it's easiest to present it as one
        name: 'ExtForge',
        href: 'https://jwklong.github.io/extforge',
        extensionId: 'special_extforge',
        iconURL: ExtForgeIcon,
        description: 'Create extensions with a block-based UI.',
        extDeveloper: 'jwklong',
        tags: ['extcreate'],
        featured: true
    },
    {
        // not really an extension, but it's easiest to present it as one
        name: (
            <FormattedMessage
                defaultMessage="Custom Extension"
                description="Name of library item to load a custom extension from a remote source"
                id="tw.customExtension.name"
            />
        ),
        extensionId: '',
        iconURL: customExtensionIcon,
        description: (
            <FormattedMessage
                defaultMessage="Load custom extensions from URLs, files, or JavaScript source code."
                description="Description of library item to load a custom extension from a custom source"
                id="tw.customExtension.description"
            />
        ),
        featured: true
    }
    /*DEPRECATED
    {
        name: 'JSON',
        extensionId: 'jgJSON',
        iconURL: jgJSONExtensionIcon,
        tags: ['penguinmod', 'datamgmt'],
        description: 'Blocks for handling JSON objects and Arrays.',
        featured: true
    },
    {
        name: 'Color Utility Blocks',
        extensionId: 'colors',
        iconURL: gsaColorUtilExtensionIcon,
        tags: ['penguinmod'],
        description: 'Converters for Hex, RGB, HSV and Decimal colors and other color related things.',
        featured: true
    },
    {
        name: 'Odd Messages',
        extensionId: 'oddMessage',
        tags: ['penguinmod'],
        iconURL: silvxrcatOddMessagesExtensionIcon,
        description: 'For logging and variable utilization.',
        featured: true,
        extDeveloper: 'silvxrcat'
    },
    {
        name: 'Extra Mathematics',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/jwklong/mathematics.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/jwklong/mathematics.avif',
        tags: ['penguinmod', 'categoryexpansion', 'math'],
        description: 'Complicated maths extension for nerds.',
        extDeveloper: 'jwklong',
        featured: true
    },
    {
        name: 'All Menus',
        extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Lily/AllMenus.js',
        iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Lily/AllMenus.svg',
        tags: ['penguinmod'],
        description: 'Every dropdown menu for each block, in one extension.',
        extDeveloper: 'LilyMakesThings',
        featured: true
    },
    {
        // not really an extension, but it's easiest to present it as one
        name: 'TurboBuilder',
        href: 'https://turbobuilder.vercel.app/',
        extensionId: 'special_turboBuilder',
        iconURL: turboBuilderIcon,
        description: 'Create your own amazing extensions using a scratch-based UI!',
        credits: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['extcreate'],
        featured: true,
        disabled: !(IsLocal || IsLiveTests)
    },
    {
        // not really an extension, but it's easiest to present it as one
        name: 'TurboBuilder - Dev Branch',
        href: 'https://turbobuilder-dev.vercel.app/',
        extensionId: 'special_turboBuilderDev',
        iconURL: turboBuilderDevIcon,
        description: 'Publicly available developer branch, with the latest features.',
        credits: 'Started by JeremyGamer13, continued by jwklong',
        tags: ['extcreate'],
        featured: true
    },*/
,
        {
            name: "Shovel Debugger",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/TheShovel/shoveldebugger.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/TheShovel/thumbnail-shoveldebugger.avif',
            tags: ['penguinmod'],
            description: "Shovel's improved and feature rich debugger!",
            featured: true
        },
        {
            name: "Server Storage",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Ikelene/serverStorageExtension.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Ikelene/serverStorageIMG.avif',
            tags: ['penguinmod'],
            description: "Similar to the server storage blocks in the 'Storage' extension, but with a better server uptime and non-global keys.\\nDid you know the server is open source?",
            featured: true
        },
        {
            name: "Storage Plus",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/storage_plus.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/storage_plus.avif',
            tags: ['penguinmod'],
            description: "A storage extension with many more features. Featuring server storage (with a fast server), local storage and more!",
            featured: true
        },
        {
            name: "MotionSprite",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/TheShovel/qoan-renderer.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/TheShovel/thumbnail-motionsprite.avif',
            tags: ['penguinmod'],
            description: "An advanced math-based animation system",
            featured: true
        },
        {
            name: "Boxed Physics",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/pooiod/Box2D.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/pooiod/B2Dimg.svg',
            tags: ['penguinmod'],
            description: "Implements the Box2D physics engine into PenguinMod, adding joints, springs, etc. This is different from TurboWarp's implementation.",
            featured: true
        },
        {
            name: "iCastRays",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/icastrays.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/icastrays.svg',
            tags: ['penguinmod'],
            description: "Cast rays into other sprites in your project.",
            featured: true
        },
        {
            name: "Object",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/skyhigh173/object.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/skyhigh173/object.svg',
            tags: ['penguinmod'],
            description: "Handle large JSON files at an extreme speed.",
            featured: true
        },
        {
            name: "Scope Variables",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/0znzw/ScopeVars2.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/0znzw/ScopeVars.avif',
            tags: ['penguinmod'],
            description: "Manage your variables in a block-like structure.",
            featured: true
        },
        {
            name: "Dictation",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/pooiod/Dictation.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/pooiod/Dictation.svg',
            tags: ['penguinmod'],
            description: "Convert your voice into text",
            featured: true
        },
        {
            name: "Doodle Recognition",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/TheShovel/doodlerec.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/TheShovel/thumbnail-doodlerec.avif',
            tags: ['penguinmod'],
            description: "A implementation of Google's Quick Draw image vision model",
            featured: true
        },
        {
            name: "Text To Speech: Redone",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/PuzzlingGGG/ttsrV2.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/PuzzlingGGG/tts.avif',
            tags: ['penguinmod'],
            description: "A better alternitive to the base text to speech extension. Powered by the TTStool API",
            featured: true
        },
        {
            name: "E2EE",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MikeDev101/e2ee.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MikeDev101/e2ee.svg',
            tags: ['penguinmod'],
            description: "A general-purpose E2EE (End-to-End Encryption) extension for Scratch.",
            featured: true
        },
        {
            name: "WebRTC",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MikeDev101/webrtc.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MikeDev101/webrtc.svg',
            tags: ['penguinmod'],
            description: "A barebones WebRTC implementation.",
            featured: true
        },
        {
            name: "PenguinHook",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/penguinhook.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/penguinhook.avif',
            tags: ['penguinmod'],
            description: "Send Webhook requests, that can be Discord or any type of webhook.",
            featured: true
        },
        {
            name: "Spritesheeter",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/spritesheeter.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/spritesheeter.avif',
            tags: ['penguinmod'],
            description: "Manage Spritesheets with ease and no trouble.",
            featured: true
        },
        {
            name: "Big Decimal",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/qxsck/big-decimal.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/qxsck/big-decimal.svg',
            tags: ['penguinmod'],
            description: "High precision operations. (Support decimals)",
            featured: true
        },
        {
            name: "Yet Another String Extension",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/YetAnotherStringExtension.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/YetAnotherStringExtension.svg',
            tags: ['penguinmod'],
            description: "A small collection of utilty blocks intended to make managing strings much, much easier.",
            featured: true
        },
        {
            name: "Algebraic Effects",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Div/divAlgEffects.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Div/divAlgEffects.svg',
            tags: ['penguinmod'],
            description: "Intercept custom actions in your scripts to pause, resume, or redirect their flow using modular handlers.",
            featured: true
        },
        {
            name: "Blobs",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Faunks/Blobs.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Faunks/Blobs.avif',
            tags: ['penguinmod'],
            description: "An extension made for handling blobs which can be used to store files. Allows to easily make blobs for the Js extension",
            featured: true
        },
        {
            name: "Git Penguin",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/justablock/gitpenguin.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/justablock/gitpenguin.avif',
            tags: ['penguinmod'],
            description: "Make requests and control the files for your GitHub repository.",
            featured: true
        },
        {
            name: "TurboWeather",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/RubyDevs/turboweather.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/RubyDevs/turboweather.avif',
            tags: ['penguinmod'],
            description: "Show weather and location data for any place in our world. Data that could be used for doxxing is deleted from results.",
            featured: true
        },
        {
            name: "Cockatiel Location",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/bruhbeast-pixel/CockatielLocation.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/bruhbeast-pixel/CockatielLocation.svg',
            tags: ['penguinmod'],
            description: "Fetch Users' IP Addresses and Location.",
            featured: true
        },
        {
            name: "CORS Proxy",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/NamelessCat/corsproxy.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/NamelessCat/corsproxy.avif',
            tags: ['penguinmod'],
            description: "Accessible CORS Proxies for fetching information with PenguinMod.",
            featured: true
        },
        {
            name: "Translation Keys",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Embin/embintranslation.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Embin/embintranslation.avif',
            tags: ['penguinmod'],
            description: "Use translation keys in your projects for multi-language support",
            featured: true
        },
        {
            name: "More Fields",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Ashime/MoreFields.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/0znzw/MoreFields.avif',
            tags: ['penguinmod'],
            description: "Custom Field Types",
            featured: true
        },
        {
            name: "Beepbox Player",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/BeepBoxPlayer.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/BeepBoxPlayer.svg',
            tags: ['penguinmod'],
            description: "Play, edit, and read songs from any BeepBox mod directly from the URL or JSON!",
            featured: true
        },
        {
            name: "Update File (Direct Access)",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Anonymous_cat1/updateFile.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Anonymous_cat1/updateFile.svg',
            tags: ['penguinmod'],
            description: "A simple extension that uses the File System Access API to update files dynamically.",
            featured: true
        },
        {
            name: "YeetYourFiles",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/yeetyourfiles.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/yeetyourfiles.png',
            tags: ['penguinmod'],
            description: "Upload files to the cloud by throwing it to outer space!",
            featured: true
        },
        {
            name: "File Upload",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Codefoxy/cfupload.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Codefoxy/cfupload.svg',
            tags: ['penguinmod'],
            description: "Upload files to the Network, can also used with Files extension.",
            featured: true
        },
        {
            name: "Video Sharing",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/pooiod/VideoSharing.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/pooiod/VideoSharing.svg',
            tags: ['penguinmod'],
            description: "Share your screen or camera to your projects!",
            featured: true
        },
        {
            name: "WindowHasher",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/pooiod/WindowHasher.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/pooiod/WindowHasher.avif',
            tags: ['penguinmod'],
            description: "Interact with URL hash: the part of the URL after a hashtag",
            featured: true
        },
        {
            name: "Scratchblocks",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/pooiod/Scratchblocks.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/pooiod/Scratchblocks.svg',
            tags: ['penguinmod'],
            description: "Generate blocks in the Scratch3, or Scratch2 format.",
            featured: true
        },
        {
            name: "AuthPenguin",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/authpenguin.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/authpenguin.avif',
            tags: ['penguinmod'],
            description: "Authenticate with anything and everything!",
            featured: true
        },
        {
            name: "Google Auth",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Ikelene/googleAuthExtension.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Ikelene/ExtensionBanner.avif',
            tags: ['penguinmod'],
            description: "Login with Google to your projects. Allows getting a name, profile picture and email from the google account.",
            featured: true
        },
        {
            name: "Discord Auth",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/NotHouse/DiscordAuth.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/NotHouse/DiscordAuth-banner.avif',
            tags: ['penguinmod'],
            description: "Login with discord to your projects. Identify users by ID and username in a secure and easy way!",
            featured: true
        },
        {
            name: "More Types",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/VeryGoodScratcher42/More-Types.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/VeryGoodScratcher42/More-Types.avif',
            tags: ['penguinmod'],
            description: "Adds more value types to PenguinMod, implementing Functions, Objects, Arrays, Sets, Maps, Symbols and Nothing.",
            featured: true
        },
        {
            name: "Cryptography",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/gaimerI17/crypto.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/gaimerI17/crypto.avif',
            tags: ['penguinmod'],
            description: "Hash, encrypt and verify values using various algorithms. Actual security not guaranteed",
            featured: true
        },
        {
            name: "Twitch",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/bop_tw/Twitch.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/bop_tw/Twitch.avif',
            tags: ['penguinmod'],
            description: "Communicate with your Twitch Chat on PenguinMod!\\n\\nPenguinMod is not affiliated with Twitch.",
            featured: true
        },
        {
            name: "Chess",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/chess-ext.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/chess-ext.avif',
            tags: ['penguinmod'],
            description: "A powerful extension that lets you manage a chessboard, customize it, use Stockfish 17 (via API), a local chess engine (Lozza) and much, MUCH more!",
            featured: true
        },
        {
            name: "Free Servers",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/WAYLIVES/FreeServers.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/WAYLIVES/FreeServersIMG.svg',
            tags: ['penguinmod'],
            description: "Here you can find a free server for your projects. And also check whether it is working now or not.\\n\\nЗдесь вы можете найти бесплатный сервер для своих проектов. А также проверить, работает он сейчас или нет.",
            featured: true
        },
        {
            name: "More Types",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/VeryGoodScratcher42/More-Types.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/VeryGoodScratcher42/More-Types.avif',
            tags: ['penguinmod'],
            description: "Adds more value types to PenguinMod, implementing Functions, Objects, Arrays, Sets, Maps, Symbols and Nothing.",
            featured: true
        },
        {
            name: "oneko",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/TheShovel/oneko.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/TheShovel/thumbnail-oneko.avif',
            tags: ['penguinmod'],
            description: "Cute cat that follows you on the block area.",
            featured: true
        },
        {
            name: "Counter++",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MrRedstonia/counterplusplus.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MrRedstonia/counterplusplus.avif',
            tags: ['penguinmod'],
            description: "Count anything, at any time, in PenguinMod!",
            featured: true
        },
        {
            name: "Paint Utils",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Fruits555000/PaintUtils.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Fruits555000/PaintUtils.svg',
            tags: ['penguinmod'],
            description: "A colour extension that lets you mix colours.",
            featured: true
        },
        {
            name: "Smoke Detector",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/electricfuzzball_pm/firealarm.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/electricfuzzball_pm/firealarm.svg',
            tags: ['penguinmod'],
            description: "Plays a beep every 30 seconds.",
            featured: true
        },
        {
            name: "Stage Brah",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/electricfuzzball_pm/StageBrah.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/electricfuzzball_pm/StageBrah.svg',
            tags: ['penguinmod'],
            description: "Spawn Brah cats in your codespace!",
            featured: true
        },
        {
            name: "Black Mold",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/electricfuzzball_pm/blackMold.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/electricfuzzball_pm/blackMold.svg',
            tags: ['penguinmod'],
            description: "mmmmm black mold",
            featured: true
        },
        {
            name: "Libxmp",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/NishiOwO/libxmp.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/NishiOwO/libxmp.svg',
            tags: ['penguinmod'],
            description: "Play tracker modules using Libxmp.",
            featured: true
        },
        {
            name: "WebAssembly",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/AndrewGaming587/agWASM.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/AndrewGaming587/agWASM.svg',
            tags: ['penguinmod'],
            description: "A way to interface with Javascript's WebAssembly API from PenguinMod! Javascript V2 extension heavily recommended.",
            featured: true
        },
        {
            name: "PenguinAI",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/MubiLop/penguingpt.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/MubiLop/penguingpt.avif',
            tags: ['penguinmod'],
            description: "Talk to AI! Use Models like DALL-E-3, GPT, LLama, Claude, and more!",
            featured: true
        },
        {
            name: "Block AI",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/TheShovel/blockAI.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/TheShovel/thumbnail-blockAI.avif',
            tags: ['penguinmod'],
            description: "An AI powered chat bot to help you code in your projects.",
            featured: true
        },
        {
            name: "Format Numbers",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/DogeisCut/FormatNumbers.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/DogeisCut/FormatNumbers.avif',
            tags: ['penguinmod'],
            description: "Format large numbers into AD standard, fixed decimal, comma separated, or scientific notation.",
            featured: true
        },
        {
            name: "Online Captcha",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/NotHouse/OnlineCaptcha.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/NotHouse/OnlineCaptcha-banner.avif',
            tags: ['penguinmod'],
            description: "Protect your project with simple, easy to use captcha implementation. Fully client-side, bypass-proof captcha solution!",
            featured: true
        },
        {
            name: "Better Storage",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/better_storage.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/betterstorage.avif',
            tags: ['penguinmod'],
            description: "Like PenguinMod's Storage Extension, but with a couple more features, and faster servers.",
            featured: true
        },
        {
            name: "Mouth Washer",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/mouth_washer.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/mw-placeholder.avif',
            tags: ['penguinmod'],
            description: "Includes many utilities related to cleaning bad words, swearing and profanity. Thought of as an extra layer of security for filtering messages.\\n\\n(ft. violet and jwklong)",
            featured: true
        },
        {
            name: "Augmented Reality",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/ar.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Shows image from camera and performs motion tracking, allowing 3D projects to correctly overlay virtual objects on real world.",
            featured: true
        },
        {
            name: "Bitwise",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/bitwise.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks that operate on the binary representation of numbers in computers.",
            featured: true
        },
        {
            name: "Clipboard",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/clipboard.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Read and write from the system clipboard.",
            featured: true
        },
        {
            name: "CloudLink V4",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/cloudlink.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A powerful WebSocket extension for Scratch.",
            featured: true
        },
        {
            name: "Encoding",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/encoding.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Encode and decode strings into their unicode numbers, base 64, or URLs.",
            featured: true
        },
        {
            name: "Game Jolt",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/gamejolt.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks that allow games to interact with the GameJolt API. Unofficial.",
            featured: true
        },
        {
            name: "itch.io",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/itchio.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks that interact with the itch.io website. Unofficial.",
            featured: true
        },
        {
            name: "Pen Plus V5 (Old)",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/penplus.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Replaced by Pen Plus V7.",
            featured: true
        },
        {
            name: "RixxyX",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/rixxyx.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Various utility blocks.",
            featured: true
        },
        {
            name: "URL Playback",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/sound.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Play sounds from URLs. Previously called \"Sound\".",
            featured: true
        },
        {
            name: "Stretch",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/stretch.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Stretch sprites horizontally or vertically.",
            featured: true
        },
        {
            name: "Text",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/text.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Manipulate characters and text.",
            featured: true
        },
        {
            name: "Utilities",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/utilities.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A bunch of interesting blocks.",
            featured: true
        },
        {
            name: "Consoles",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/-SIPC-/consoles.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks that interact with the JavaScript console built in to your browser's developer tools.",
            featured: true
        },
        {
            name: "Time",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/-SIPC-/time.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks for times, dates, and time zones.",
            featured: true
        },
        {
            name: "rxFS",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/0832/rxFS2.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks for interacting with a virtual in-memory filesystem.",
            featured: true
        },
        {
            name: "NFCWarp",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Alestore/nfcwarp.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Allows reading data from NFC (NDEF) devices. Only works in Chrome on Android.",
            featured: true
        },
        {
            name: "Extendable Blocks",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CST1229/extendableblocks.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks with inputs that can be added and removed.",
            featured: true
        },
        {
            name: "Images",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CST1229/images.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Some blocks for working with images.",
            featured: true
        },
        {
            name: "HTML Encode",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Clay/htmlEncode.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Escape untrusted text to safely include in HTML.",
            featured: true
        },
        {
            name: "Key Simulation",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CubesterYT/KeySimulation.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Simulate key presses and mouse clicks.",
            featured: true
        },
        {
            name: "TurboHook",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CubesterYT/TurboHook.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Allows you to use webhooks.",
            featured: true
        },
        {
            name: "Webhooks",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CubesterYT/Webhooks.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A modern, very capable Webhook extension.",
            featured: true
        },
        {
            name: "Window Controls",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/CubesterYT/WindowControls.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Move, resize, rename the window, enter fullscreen, get screen size, and more.",
            featured: true
        },
        {
            name: "Wake Lock",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/DNin/wake-lock.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Prevent the computer from falling asleep.",
            featured: true
        },
        {
            name: "Camera V1 (Buggy)",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/DT/cameracontrols.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Move the visible part of the stage.",
            featured: true
        },
        {
            name: "Format Numbers",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/DogeisCut/FormatNumbers.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Format large numbers into AD standard, fixed decimal, comma separated, or scientific notation.",
            featured: true
        },
        {
            name: "Tween",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/JeremyGamer13/tween.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Easing methods for smooth animations.",
            featured: true
        },
        {
            name: "Asset Manager",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/Assets.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Add, remove, and get data from various types of assets.",
            featured: true
        },
        {
            name: "Cast",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/Cast.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Convert values between types.",
            featured: true
        },
        {
            name: "Comment Blocks",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/CommentBlocks.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Annotate your scripts.",
            featured: true
        },
        {
            name: "Hidden Block Collection",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/HackedBlocks.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Various \"hacked blocks\" that work in Scratch but are not visible in the palette.",
            featured: true
        },
        {
            name: "List Tools",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/ListTools.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "An assortment of new ways to interact with lists.",
            featured: true
        },
        {
            name: "Looks Plus",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/LooksPlus.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Expands upon the looks category, allowing you to show/hide, get costume data and edit SVG skins on sprites.",
            featured: true
        },
        {
            name: "More Events",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/MoreEvents.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Start your scripts in new ways.",
            featured: true
        },
        {
            name: "More Timers",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/MoreTimers.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Control several timers at once.",
            featured: true
        },
        {
            name: "Skins",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/Skins.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Have your sprites render as other images or costumes.",
            featured: true
        },
        {
            name: "Sound Expanded",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/SoundExpanded.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Adds more sound-related blocks.",
            featured: true
        },
        {
            name: "Video",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/Video.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Play videos from URLs.",
            featured: true
        },
        {
            name: "Lily's Toolbox",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/lmsutils.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Previously called LMS Utilities.",
            featured: true
        },
        {
            name: "RGB Channels",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Longboost/color_channels.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Only render or stamp certain RGB channels.",
            featured: true
        },
        {
            name: "More Randomness",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/LukeAnimationss/MoreRandomness.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Adds blocks related to randomness, driven by an editable seed.",
            featured: true
        },
        {
            name: "Graphics 2D",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NOname-awa/graphics2d.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks to compute lengths, angles, and areas in two dimensions.",
            featured: true
        },
        {
            name: "More Comparisons",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NOname-awa/more-comparisons.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "More comparison blocks.",
            featured: true
        },
        {
            name: "Control Controls",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NexusKitten/controlcontrols.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Show and hide the project's controls.",
            featured: true
        },
        {
            name: "More Motion",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NexusKitten/moremotion.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "More motion-related blocks.",
            featured: true
        },
        {
            name: "S-Grab",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NexusKitten/sgrab.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Get information about Scratch projects and Scratch users.",
            featured: true
        },
        {
            name: "SharpVox Text to Speech",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/NishiOwO/dectalk.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Text to speech powered by SharpVox (previously DECtalk). Does not use an internet connection, so it works offline. English only.",
            featured: true
        },
        {
            name: "Vibration",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/PwLDev/vibration.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Control the device's vibration. Only works on Chrome for Android.",
            featured: true
        },
        {
            name: "Geolocation",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/SamuelLouf/Geolocation.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Get the user's current location (requires permission from browser). Not supported in desktop app or Electron packaged projects.",
            featured: true
        },
        {
            name: "Wikipedia",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/SamuelLouf/Wikipedia.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Fetch the content of Wikipedia pages.",
            featured: true
        },
        {
            name: "Camera V2",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/SharkPool/Camera.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Move the visible part of the stage.",
            featured: true
        },
        {
            name: "Messages+",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/SharkPool/Messages-Plus.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Powerful new message blocks that work with vanilla broadcasts.",
            featured: true
        },
        {
            name: "BigInt",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Skyhigh173/bigint.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Math blocks that work on infinitely large integers (no decimals).",
            featured: true
        },
        {
            name: "ShovelUtils",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/TheShovel/ShovelUtils.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A bunch of miscellaneous blocks.",
            featured: true
        },
        {
            name: "Simple 3D",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Xeltalliv/simple3D.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Make GPU accelerated 3D projects easily.",
            featured: true
        },
        {
            name: "Delta Time",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/XeroName/Deltatime.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Precise delta timing blocks.",
            featured: true
        },
        {
            name: "Ask Before Closing Tab",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/XmerOriginals/closecontrol.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Show a prompt when someone tries to close the tab.",
            featured: true
        },
        {
            name: "Search Params",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/ZXMushroom63/searchApi.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Interact with URL search parameters: the part of the URL after a question mark.",
            featured: true
        },
        {
            name: "Numerical Encoding V1",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/cs2627883/numericalencoding.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Use V2 instead as it is more efficient. V1 only exists for compatibility reasons.",
            featured: true
        },
        {
            name: "WebSocket",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/godslayerakp/ws.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Manually connect to WebSocket servers.",
            featured: true
        },
        {
            name: "Video Sprites",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/lab/video-sprites.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Replace sprites with a live video feed. Compatible with Scratch Lab's Video Sprites experiment.",
            featured: true
        },
        {
            name: "Notifications",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/mdwalters/notifications.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Display notifications.",
            featured: true
        },
        {
            name: "Sensing Plus",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/obviousAlexC/SensingPlus.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "An extension to the sensing category.",
            featured: true
        },
        {
            name: "Newgrounds",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/obviousAlexC/newgroundsIO.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks that allow games to interact with the Newgrounds API. Unofficial.",
            featured: true
        },
        {
            name: "Pen Plus V7",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/obviousAlexC/penPlus.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Advanced rendering capabilities.",
            featured: true
        },
        {
            name: "Data Analysis",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/qxsck/data-analysis.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Blocks to compute means, medians, maximums, minimums, variances, and modes.",
            featured: true
        },
        {
            name: "Variable and list",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/qxsck/var-and-list.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "More blocks related to variables and lists.",
            featured: true
        },
        {
            name: "Screen Resolution",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/shreder95ua/resolution.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Get the resolution of the primary screen.",
            featured: true
        },
        {
            name: "Base",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/true-fantom/base.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Convert numbers between bases.",
            featured: true
        },
        {
            name: "Couplers",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/true-fantom/couplers.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A few adapter blocks.",
            featured: true
        },
        {
            name: "Math",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/true-fantom/math.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "A lot of operators blocks, from exponentiation to trigonometric functions.",
            featured: true
        },
        {
            name: "Network",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/true-fantom/network.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Various blocks for interacting with the network.",
            featured: true
        },
        {
            name: "RegExp",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/true-fantom/regexp.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Full interface for working with Regular Expressions.",
            featured: true
        },
        {
            name: "Longman Dictionary",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/veggiecan/LongmanDictionary.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Get the definitions of words from the Longman Dictionary in your projects.",
            featured: true
        },
        {
            name: "Browser Fullscreen",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/veggiecan/browserfullscreen.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Enter and exit fullscreen mode.",
            featured: true
        },
        {
            name: "Mobile Keyboard",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/veggiecan/mobilekeyboard.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Show the keyboard on mobile devices and get the users input without showing any input modal.",
            featured: true
        },
        {
            name: "Dictionaries",
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/vercte/dictionaries.js',
            iconURL: defaultExtensionIcon,
            tags: ['turbowarp'],
            description: "Use the power of dictionaries in your project.",
            featured: true
        }
];

/*
----------------------------------------------
### NOTE TO PENGUINMOD FORKS: ###
Please DO NOT make the extensions below accessible in the editor without livetests!
They are NOT fully developed for people to use and create full projects with!

These extensions could have missing features, cause random errors, broken projects, or even crash the editor!
Moving these into the main extension list will cause people who use your fork to assume they are ready for them to use!

Please keep these in livetests to reduce bug reports on your fork! :)
----------------------------------------------
*/
if (IsLocal || IsLiveTests) {
    const extras = [
        {
            name: (
                <FormattedMessage
                    defaultMessage="HTML Canvas"
                    description="Name of Text extension"
                    id="canvas.name"
                />
            ),
            extensionId: 'newCanvas',
            iconURL: canvasExtensionBanner,
            tags: ['penguinmod'],
            insetIconURL: canvasExtensionIcon,
            customInsetColor: '#0094FF',
            description: (
                <FormattedMessage
                    defaultMessage="Extra drawing tools using an HTML Canvas. Works well when used with other extensions."
                    description="Description of Text extension"
                    id="text.description"
                />
            ),
            featured: true
        },
        {
            name: 'OLD Canvas',
            extensionId: 'canvas',
            iconURL: canvasExtensionBanner,
            tags: ['penguinmod'],
            insetIconURL: canvasExtensionIcon,
            customInsetColor: '#0094FF',
            description: 'depracated version of HTML Canvas.',
            featured: true
        },
        {
            name: 'Legacy Files',
            extensionId: 'jgFiles',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', 'datamgmt'],
            description: 'Basic blocks for files. This has been replaced by the TurboWarp files extension.',
            featured: true
        },
        {
            name: 'Clone Communication',
            extensionId: 'jgClones',
            iconURL: jgCloneManagerExtensionIcon,
            tags: ['penguinmod'],
            description: 'Mainly sharing data between clones and the main sprite, but also some other small features. This has been replaced by the TurboWarp Clones+ extension.',
            featured: true
        },
        {
            name: 'Easy Save',
            extensionId: 'jgEasySave',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', 'datamgmt'],
            description: 'Save variables, lists and extra info to a file, then load those things back in.',
            featured: true
        },
        {
            name: (
                <FormattedMessage
                    defaultMessage="TurboWarp Blocks"
                    description="Name of TW extension"
                    id="tw.twExtension.name"
                    values={{
                        APP_NAME: "TurboWarp"
                    }}
                />
            ),
            extensionId: 'tw',
            twDeveloper: 'GarboMuffin',
            tags: ['turbowarp'],
            insetIconURL: turbowarpIcon,
            iconURL: twIcon,
            description: 'Weird new blocks. Replaced by Sensing Expansion.',
            featured: true
        },
        {
            name: 'the doo doo extension',
            extensionId: 'jgDooDoo',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', 'joke'],
            description: 'dr bob eae',
            featured: true
        },
        {
            name: 'Christmas',
            extensionId: 'jgChristmas',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/JeremyGamer13/christmas.avif',
            tags: ['penguinmod', 'joke'],
            description: 'hooraye',
            featured: true
        },
        {
            name: 'an amazing extension',
            extensionId: 'jgBestExtension',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/JeremyGamer13/epic.avif',
            internetConnectionRequired: true,
            tags: ['penguinmod', 'joke'],
            description: 'this is SUCH A GOOD EXTENSION USE IT NOW',
            featured: true
        },
        {
            name: 'Epic utilities',
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/SharkPool/AprilFools.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/JeremyGamer13/epicutils.avif',
            tags: ['penguinmod', 'joke'],
            description: 'the super good utilities brought to you by todays sponsor sharkpool (the epic utilities)',
            featured: true
        },
        {
            name: 'CATS',
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Gen1x/CATS.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/Gen1x/cats.avif',
            tags: ['penguinmod', 'joke'],
            description: 'Blocks related to cats.',
            extDeveloper: 'G1nX',
            featured: true
        },
        {
            name: 'McUtils',
            extensionId: 'https://foamia.pages.dev/blocks/extensions/turbowarp/Lily/McUtils.js',
            tags: ['turbowarp', 'joke'],
            iconURL: 'https://foamia.pages.dev/blocks/extensions/turbowarp/images/Lily/McUtils.png',
            insetIconURL: turbowarpIcon,
            description: 'Basic utilities for any fast food employee',
            featured: true,
            twDeveloper: 'LilyMakesThings'
        },
        {
            name: 'image blocks',
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/Ashime/funneimageblocks.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/penguinmod/images/JeremyGamer13/screenshot1.avif',
            tags: ['penguinmod', 'joke'],
            internetConnectionRequired: true,
            description: 'who needs cat blocks when you have penguin block',
            extDeveloper: 'Ashimee, 0znzw, CST1229',
            featured: true
        },
        {
            name: 'fire in the hole',
            extensionId: 'https://foamia.pages.dev/blocks/extensions/penguinmod/extensions/JeremyGamer13/FireInTheHole.js',
            iconURL: 'https://foamia.pages.dev/blocks/extensions/thirdparty/files/emojis/cluelesssmile.png',
            tags: ['penguinmod', 'joke'],
            internetConnectionRequired: true,
            description: 'april fools took too long man this joke is not funny anymore',
            featured: true
        },
        {
            name: 'Unite',
            extensionId: 'jwUnite',
            iconURL: jwUniteExtensionIcon,
            tags: ['penguinmod'],
            description: 'Legacy extension that was eventually merged into the default toolbox.',
            featured: true
        },
        {
            name: 'Debugging',
            extensionId: 'jgDebugging',
            iconURL: jgDebuggingIcon,
            tags: ['penguinmod'],
            description: 'Log information and run commands. Good for debugging packaged projects or just easily changing things.',
            featured: true
        },
                                        {
            name: (
                <FormattedMessage
                    defaultMessage="OOP"
                    description="Name of OOP extension"
                    id="jwStructs.jwStructsExtension.name"
                />
            ),
            extensionId: 'jwStructs',
            tags: ['penguinmod'],
            iconURL: jwStructsExtensionIcon,
            description: (
                <FormattedMessage
                    defaultMessage="Removed from list. OOP blocks. OOp is a programming paradigm that uses objects and their interactions to design applications and computer programs."
                    description="Description of OOP extension"
                    id="jwStructs.jwStructsExtension.description"
                />
            ),
            featured: true
        },
        {
            name: 'PenguinMod Permissions',
            extensionId: 'JgPermissionBlocks',
            iconURL: jgPermissionExtensionIcon,
            tags: ['penguinmod'],
            description: 'Legacy extension, old blocks no longer serve a real purpose. Direct blocks to manage permissions that PenguinMod requires you have to do certain tasks.',
            featured: true
        },
        {
            name: 'Jeremys Dev Tools',
            extensionId: 'jgDev',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod'],
            description: 'Test extension to see if things are possible.\nDO NOT USE THIS IN PRODUCTION as blocks are subject to change and may corrupt your projects.',
            credits: 'Some features added from LilyMakesThings, CubesterYT, TheShovel',
            featured: true
        },
        {
            name: '3D',
            extensionId: 'jg3d',
            iconURL: defaultExtensionIcon,
            tags: ['penguinmod', '3d'],
            customInsetColor: '#B200FF',
            insetIconURL: jg3dInsetExtensionIcon,
            description: 'Do not use for real projects. Not recommended, unstable, and will be rewritten/remade entirely at a later date. In development.',
            featured: true,
            extensionWarningOnImport: true
        },
        {
            name: '3D Physics',
            extensionId: 'fr3d',
            iconURL: fr3dPhysicsExtensionIcon,
            tags: ['penguinmod', '3d'],
            customInsetColor: '#D066FE',
            insetIconURL: fr3dPhysicsInsetExtensionIcon,
            description: 'Physics for the 3D extension.',
            featured: true
        },
        {
            name: '3D Virtual Reality',
            extensionId: 'jg3dVr',
            iconURL: jg3dVrExtensionIcon,
            tags: ['penguinmod', 'hardware', '3d'],
            customInsetColor: '#B200FF',
            insetIconURL: jg3dVrInsetExtensionIcon,
            description: 'Do not use for real projects. Not recommended, unstable, and will be rewritten/remade entirely at a later date. In development. May break compatibility. Allow players to really jump into your world!',
            featured: true,
            extensionWarningOnImport: true
        },
        {
            name: 'Interfaces',
            extensionId: 'jgInterfaces',
            iconURL: jgsilvxrcatInterfacesExtensionIcon,
            credits: 'silvxrcat',
            tags: ['penguinmod'],
            description: 'In development.',
            featured: true
        },
        {
            name: 'Packager Applications',
            extensionId: 'jgPackagerApplications',
            iconURL: jgPackagerApplicationsExtensionIcon,
            insetIconURL: jgPackagerApplicationsInsetExtensionIcon,
            twDeveloper: 'CubesterYT',
            customInsetColor: '#66B8FF',
            tags: ['penguinmod', 'packager'],
            description: 'In development. Do extra things in packaged applications that you can\'t do in the website!',
            featured: true
        },

        {
            name: 'Inline Blocks',
            extensionId: 'pmInlineBlocks',
            iconURL: pmInlineBlocksExtensionIcon,
            tags: ['penguinmod'],
            description: 'Create quick blocks for simple tasks. Insert them into any circle spot and have them return any value you want.',
            featured: true
        },
        {
            name: (
                <FormattedMessage
                    defaultMessage="Pathfinding"
                    description="Name of Pathfinding extension"
                    id="jgPathfinding.Pathfinding.name"
                />
            ),
            extensionId: 'jgPathfinding',
            tags: ['penguinmod'],
            iconURL: jgPathfindingExtensionIcon,
            description: (
                <FormattedMessage
                    defaultMessage="(Unstable and or laggy; Needs further work) Have sprites navigate around obstacles in your game instead of clipping into them."
                    description="Description of Pathfinding extension"
                    id="jgPathfinding.Pathfinding.description"
                />
            ),
            featured: true
        },
        {
            name: 'Animation',
            extensionId: 'jgAnimation',
            iconURL: jgAnimationExtensionIcon,
            tags: ['penguinmod'],
            description: 'In development. Currently buggy and missing features.',
            featured: true
        },
        {
            name: 'Virtual Reality',
            extensionId: 'jgVr',
            iconURL: jgVrExtensionIcon,
            tags: ['penguinmod', 'hardware'],
            description: 'In development.',
            extDeveloper: "JeremyGamer13",
            extraLabels: [
                {
                    name: "Uses code from",
                    value: "\"Augmented Reality\" by Vadik1"
                }
            ],
            featured: true,
            extensionWarningOnImport: true
        }

    ];
    extras.forEach(ext => {
        menuItems.push(ext);
    });
}

export default menuItems;
