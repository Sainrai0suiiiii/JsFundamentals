// TODO: Yo classic bug fix garnus - Code A output galat cha, Code B sahi banaunus (var lai let ma convert garera)

function createButtons() {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(`Button ${i} clicked`), 100);
  }
}
createButtons();
// Expected: Button 0, Button 1, Button 2
// Actual output k aaucha herनुहोस्, ani fix garnus