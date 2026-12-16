/**
 * A module for getting the animations of the characters and maniuplating them properly 
 */

/**
 * The square size of any given frame
 * @type {Number}
 */
const FrameSize = 32;

/**
 * The number of frames there are in all frames
 * @type {Number}
 */
const FrameCount = 3;

/**
 * How fast animations will play in-game
 * @type {Number}
 */
const FPS = 2;

/**
 * Gets the frames from a particular character
 * @param {String} name the name of the character
 * 
 * @returns {Array<PIXI.Texture>} The frames associated with the character
 */
function getFrames(name){
    const spriteSheet = PIXI.Assets.get(`${name}-idle-anim`);
    spriteSheet.source.scaleMode = "nearest";

    let foundFrames = [];

    for (let i = 0; i < FrameCount; i++){
        foundFrames.push(new PIXI.Texture({
            source: spriteSheet.source,
            frame: new PIXI.Rectangle(i * FrameSize, 0, FrameSize, FrameSize),
        }));
    }

    return foundFrames;
}

/**
 * Gets a portrait of a character 
 * @param {String} name The name of the character that the game 
 * @param {Number} scale How big in scale the character should be
 * @returns {PIXI.Sprite} the portrait of the character
 */
export function createPortrait(name, scale){
    let portrait = new PIXI.Sprite(getFrames(name)[0]);

    portrait.anchor.set(0.5);
    portrait.scale.set(scale);

    return portrait;
}

/**
 * Creates the battle animation based on the character
 * 
 * @param {String} name the name of the character
 * @param {Number} scale How big in scale the sprites should be
 * @returns The character's animation
 */
export function createBattleAnimation(name, scale){
    let battleAnimation = new PIXI.AnimatedSprite(getFrames(name));

    battleAnimation.anchor.set(0.5);
    battleAnimation.scale.set(scale);
    battleAnimation.animationSpeed = FPS / 60;
    battleAnimation.play();

    return battleAnimation;
}