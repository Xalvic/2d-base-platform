export default class Player {
  constructor(game) {
    this.game = game;
    this.width = 50;
    this.height = 50;
    this.x = 100;
    this.y = 100;
    this.speed = 200;
    this.color = "blue";
  }

  update(deltaTime, input, width, height) {
    if (input.keys.includes("ArrowRight")) this.x += this.speed * deltaTime;
    if (input.keys.includes("ArrowLeft")) this.x -= this.speed * deltaTime;
    if (input.keys.includes("ArrowDown")) this.y += this.speed * deltaTime;
    if (input.keys.includes("ArrowUp")) this.y -= this.speed * deltaTime;

    this.x = Math.max(0, Math.min(width - this.width, this.x));
    this.y = Math.max(0, Math.min(height - this.height, this.y));
  }

  draw(context) {
    context.fillStyle = this.color;
    context.fillRect(this.x, this.y, this.width, this.height);
  }
}
