let map = document.getElementById("map");

let markers = [];

class Marker {
  constructor(x, y, color) {
    this.x = x;
    this.y = y;
    this.color = color;

    this.element = document.createElement("div");
    this.element.className = "marker " + color;

    this.setPosition();
    this.addClickEvent();
  }

  setPosition() {
    this.element.style.left = this.x + "px";
    this.element.style.top = this.y + "px";
  }

  addClickEvent() {
    this.element.addEventListener("click", () => {
      alert(`Marker ${this.color} at (${this.x}, ${this.y})`);
    });
  }

  addTo(parent) {
    parent.appendChild(this.element);
  }

  remove() {
    this.element.remove();
  }
}

document.getElementById("btnAdd").addEventListener("click", () => {
  let x = Math.random() * 380;
  let y = Math.random() * 380;

  let colors = ["red", "blue", "green"];
  let color = colors[Math.floor(Math.random() * colors.length)];

  let marker = new Marker(x, y, color);
  marker.addTo(map);

  markers.push(marker);
});

document.getElementById("btnClear").addEventListener("click", () => {
  markers.forEach((marker) => marker.remove());
  markers = [];

  // status layer (awal: tampil)
  let isVisible = true;

  document.getElementById("btnToggle").addEventListener("click", () => {
    isVisible = !isVisible;

    markers.forEach((marker) => {
      marker.element.style.display = isVisible ? "block" : "none";
    });
  });
});
