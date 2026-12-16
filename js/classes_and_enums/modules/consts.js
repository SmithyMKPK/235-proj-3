/**
 * This file is meant to hold exportable constants that are relevant to the entire game. Essentially, the home of global variables
 */ 

/**
 * How wide the PIXI application will be
 * @type {Number}
 */
export const sceneWidth = 600;

/**
 * How tall the PIXI application will be
 * @type {Number}
 */
export const sceneHeight = 600;

/**
 * The font that each node will have here
 * @type {String}
 */
export const DefaultFont = 'Arial';

/**
 * The default color that the text will have
 * @type {PIXI.FillInput}
 */
export const DefaultColor = 'white';

/**
 * The style, including font, in how the title label should look
 * @type {PIXI.TextStyle}
 */
export const TitleLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 36,
    fill: DefaultColor,
    align: 'center',
});

/**
 * The style for how subtexts should be
 * @type {PIXI.TextStyle}
 */
export const SubtitleLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 25,
    fill: DefaultColor,
    align: 'center',
});

/**
 * The style for how regular sized texts should be
 * @type {PIXI.TextStyle}
 */
export const RegularLabelStyle = new PIXI.TextStyle({
    fontFamily: DefaultFont,
    fontSize: 20,
    fill: DefaultColor,
    align: 'center',
});