class WindowsRenderer {
  renderPlay(type) {
    console.log(`Reproduzindo ${type} no Windows`);
  }
}

class LinuxRenderer {
  renderPlay(type) {
    console.log(`Reproduzindo ${type} no Linux`);
  }
}

class Type {
  constructor(renderer) {
    this.renderer = renderer;
  }
}

class Audio extends Type {
  play() {
    this.renderer.renderPlay("áudio");
  }
}

class Video extends Type{
  play() {
    this.renderer.renderPlay("vídeo");
  }
}

// Cliente
const windows = new WindowsRenderer();
const linux = new LinuxRenderer();

const c1 = new Audio(windows);
c1.play();

const c2 = new Audio(linux);
c2.play();

const s1 = new Video(windows);
s1.play();

const s2 = new Video(linux);
s2.play();
