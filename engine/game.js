import Player from "./player.js";
import InputHandler from "./input.js";

export default class Game {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.input = new InputHandler();
    this.player = new Player(this);
  }

  update(deltaTime) {
    this.player.update(deltaTime, this.input, this.width, this.height);
  }

  draw(context) {
    this.player.draw(context);
  }
}
