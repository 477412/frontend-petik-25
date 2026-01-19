import { Component } from "react";

export default class Lifecycle extends Component {
  constructor(props) {
    super(props);
    console.log("1. Constructor: Komponen dibuat");
    this.state = {
      count: 0,
    };
  }

  componentDidMount() {
    console.log("2. componentDidMount: komponen sudah dirender ke DOM");

    // Perubahan pada DOM : Mengubah teks button, warna teks dan background
    const btn = document.getElementById("btn");
    if (btn) {
      btn.textContent = "Klik untuk tambah";
      btn.style.backgroundColor = "#3674b5";
      btn.style.color = "#fff";

      this.Interval = setInterval(() => {
        console.log("Count sekarang", this.state.count);
      }, 1000);
    }
  }

  componentDidUpdate(prevProps, prevState) {
    console.log(
      "3. componentDidUpdate: komponen diperbarui",
      prevState.count,
      "->",
      this.state.count
    );
  }
  componentWillUnmount() {
    console.log("4. componentWillUnmount: komponen akan dihapus");
    clearInterval(this.Interval);
  }

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    console.log("render: komponen sedang dirender");

    return (
      <div>
        <h2>React Lifecycle</h2>
        <p>Count: {this.state.count}</p>
        <button id="btn" onClick={this.increment}>
          Tambah
        </button>
      </div>
    );
  }
}
