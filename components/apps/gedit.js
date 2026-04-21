import React, { Component } from "react";

export class Gedit extends Component {
  constructor() {
    super();
    this.state = {
      subject: "",
      message: "",
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.id]: e.target.value });
  };

  sendMessage = () => {
    let { subject, message } = this.state;

    subject = subject.trim();
    message = message.trim();

    if (!message) {
      alert("Message cannot be empty!");
      return;
    }

    const email = "kumar.sgoyal@gmail.com";

    const mailtoLink = `mailto:${email}?subject=${encodeURIComponent(
      subject || "Portfolio Message",
    )}&body=${encodeURIComponent(`${message}`)}`;

    window.location.href = mailtoLink;

    // Optional: close window immediately
    const closeBtn = document.getElementById("close-gedit");
    if (closeBtn) closeBtn.click();
  };

  render() {
    return (
      <div className="w-full h-full flex flex-col bg-ub-cool-grey text-white select-none">
        {/* Top Bar */}
        <div className="flex items-center justify-between w-full bg-ub-gedit-light bg-opacity-60 border-b border-t border-blue-400 text-sm">
          <span className="font-bold ml-2">Send a Message to Me</span>
          <div
            onClick={this.sendMessage}
            className="border border-black bg-black bg-opacity-50 px-3 py-0.5 my-1 mx-1 rounded hover:bg-opacity-80 cursor-pointer"
          >
            Send
          </div>
        </div>

        {/* Inputs */}
        <div className="flex-grow flex flex-col bg-ub-gedit-dark">
          {/* Subject */}
          <div className="relative">
            <input
              id="subject"
              value={this.state.subject}
              onChange={this.handleChange}
              className="w-full pl-6 py-1 bg-transparent outline-none"
              placeholder="Subject"
              type="text"
            />
            <span className="absolute left-1 top-1 text-sm">2</span>
          </div>

          {/* Message */}
          <div className="relative flex-grow">
            <textarea
              id="message"
              value={this.state.message}
              onChange={this.handleChange}
              className="w-full h-full resize-none pl-6 py-1 bg-transparent outline-none"
              placeholder="Message"
            />
            <span className="absolute left-1 top-1 text-sm">3</span>
          </div>
        </div>
      </div>
    );
  }
}

export default Gedit;

export const displayGedit = () => {
  return <Gedit />;
};
