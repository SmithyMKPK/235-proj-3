/**
 * This script is meant to store references to all of the assets that exist in the game
 */


/**
 * The name of the characters to grab their file name
 */
const CharacterNames = ["dark_wizard", "fire_wizard", "toxic_wizard"];

const CharacterBundles = CharacterNames.map(name => ({
    name: `character-${name}`,
    assets: [
        {alias: `${name}-idle-anim`, src: `assets/characters/${name}.png`},
    ],
}));

/**
 * @param {String} name
 * @returns {String} The bundle that holds a character's art
 */
export function characterBundle(name){
    return `character-${name}`;
}

/**
 * A collection of bundles for all non-character-related assets
 */
export const manifest = {
    bundles: [
        {
            name: "menu",
            assets: [
                {
                    alias: "logo", src: "assets/godot-logo.png"
                },
            ],
        },
        ...CharacterBundles,
    ]
}