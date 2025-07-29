import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();
    this.state = {
      person: {
        fullName: "Salem Amine Mlayeh",
        bio: "engineering student and web developer",
        imgSrc: "https://media.licdn.com/dms/image/v2/D4E03AQF8Y28IgtGWJw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1727260847262?e=1756944000&v=beta&t=SGUa8iPrWeOwU32ARvuMKMmoMBnZgc21myWE1kqLHxI",
        profession: "electrical engineer"
      },
      show: false,
      mountedTime: 0
    };
    this.timer = null;
  }

  toggleShow = () => {
    this.setState((prevState) => ({ show: !prevState.show }));
  };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000); // Every second
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    const { fullName, bio, imgSrc, profession } = this.state.person;

    return (
      <div className="App">
        <h1>Class-Based Component</h1>

        <button onClick={this.toggleShow}>
          {this.state.show ? "Hide Profile" : "Show Profile"}
        </button>

        {this.state.show && (
          <div className="profile">
            <img src={imgSrc} alt={fullName} />
            <h2>{fullName}</h2>
            <p><strong>Profession:</strong> {profession}</p>
            <p>{bio}</p>
          </div>
        )}

        <p>Component has been mounted for: {this.state.mountedTime} seconds</p>
      </div>
    );
  }
}

export default App;
