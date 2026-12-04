// Hoe verder je geraakt, hoe sterker de units in de shop
export function getTier(wave){
    if (wave <= 2) return 1;
    if (wave <= 5) return 2;
    if (wave <= 8) return 3;
    if (wave <= 10) return 4;
    return 5;
}
