import React, { Component } from "react";
import $ from "jquery";
import ReactGA from "react-ga4";

export class Terminal extends Component {
  constructor() {
    super();
    this.cursor = "";
    this.terminal_rows = 1;
    this.current_directory = "~";
    this.curr_dir_name = "root";
    this.prev_commands = [];
    this.commands_index = -1;

    this.child_directories = {
      root: ["about", "skills", "projects", "experience", "k8s", "dr"],
    };

    this.state = {
      terminal: [],
    };
  }

  componentDidMount() {
    this.reStartTerminal();
  }

  componentDidUpdate() {
    clearInterval(this.cursor);
    this.startCursor(this.terminal_rows - 2);
  }

  componentWillUnmount() {
    clearInterval(this.cursor);
  }

  reStartTerminal = () => {
    clearInterval(this.cursor);
    $("#terminal-body").empty();

    setTimeout(() => {
      document.getElementById("terminal-body").innerHTML += `
        <div class="mb-2 text-green-400">
          Welcome to Sahil's Terminal 👨‍💻 <br/>
          Type <b>help</b> to explore.
        </div>
      `;
      this.appendTerminalRow();
    }, 100);
  };

  appendTerminalRow = () => {
    let terminal = this.state.terminal;
    terminal.push(this.terminalRow(this.terminal_rows));
    this.setState({ terminal });
    this.terminal_rows += 2;
  };

  terminalRow = (id) => {
    return (
      <React.Fragment key={id}>
        <div className="flex w-full h-5">
          <div className="flex">
            <div className="text-ubt-green">kumarsgoyal@k8s-node</div>
            <div className="text-white mx-px font-medium">:</div>
            <div className="text-ubt-blue">{this.current_directory}</div>
            <div className="text-white mx-px font-medium mr-1">$</div>
          </div>
          <div
            id="cmd"
            onClick={this.focusCursor}
            className="bg-transperent relative flex-1 overflow-hidden"
          >
            <span
              id={`show-${id}`}
              className="float-left whitespace-pre pb-1 tracking-wider"
            ></span>
            <div
              id={`cursor-${id}`}
              className="float-left mt-1 w-1.5 h-3.5 bg-white"
            ></div>
            <input
              id={`terminal-input-${id}`}
              data-row-id={id}
              onKeyDown={this.checkKey}
              onBlur={this.unFocusCursor}
              className="absolute top-0 left-0 w-full opacity-0 outline-none bg-transparent"
              spellCheck={false}
              autoFocus={true}
              autoComplete="off"
              type="text"
            />
          </div>
        </div>
        <div id={`row-result-${id}`} className="my-2 font-normal"></div>
      </React.Fragment>
    );
  };

  focusCursor = (e) => {
    clearInterval(this.cursor);
    this.startCursor($(e.target).data("row-id"));
  };

  unFocusCursor = (e) => {
    this.stopCursor($(e.target).data("row-id"));
  };

  startCursor = (id) => {
    clearInterval(this.cursor);
    $(`input#terminal-input-${id}`).trigger("focus");

    $(`input#terminal-input-${id}`).on("input", function () {
      $(`#cmd span#show-${id}`).text($(this).val());
    });

    this.cursor = window.setInterval(function () {
      const cursor = $(`#cursor-${id}`);
      cursor.css({
        visibility:
          cursor.css("visibility") === "visible" ? "hidden" : "visible",
      });
    }, 500);
  };

  stopCursor = (id) => {
    clearInterval(this.cursor);
    $(`#cursor-${id}`).css({ visibility: "visible" });
  };

  removeCursor = (id) => {
    this.stopCursor(id);
    $(`#cursor-${id}`).hide();
  };

  clearInput = (id) => {
    $(`input#terminal-input-${id}`).trigger("blur");
  };

  checkKey = (e) => {
    const id = $(e.target).data("row-id");

    if (e.key === "Enter") {
      const command = $(`input#terminal-input-${id}`).val().trim();
      if (!command) return;

      this.removeCursor(id);
      this.handleCommands(command, id);

      this.prev_commands.push(command);
      this.commands_index = this.prev_commands.length - 1;

      this.clearInput(id);
    } else if (e.key === "ArrowUp") {
      const cmd =
        this.commands_index >= 0 ? this.prev_commands[this.commands_index] : "";

      $(`input#terminal-input-${id}`).val(cmd);
      $(`#show-${id}`).text(cmd);
      this.commands_index--;
    } else if (e.key === "ArrowDown") {
      if (this.commands_index < this.prev_commands.length - 1) {
        this.commands_index++;
      }

      const cmd = this.prev_commands[this.commands_index] || "";
      $(`input#terminal-input-${id}`).val(cmd);
      $(`#show-${id}`).text(cmd);
    }
  };

  childDirectories = (parent) => {
    let files = [`<div class="flex flex-wrap">`];
    this.child_directories[parent]?.forEach((file) => {
      files.push(`<span class="font-bold mr-2 text-ubt-blue">${file}</span>`);
    });
    files.push(`</div>`);
    return files;
  };

  handleCommands = (command, rowId) => {
    let [main] = command.split(" ");
    let result = "";

    switch (main) {
      case "help":
        result = `
          <div class="space-y-2">
            <div class="font-bold text-white">Available Commands:</div>
            <div class="ml-4">
              <div class="text-ubt-blue">→ about     <span class="text-gray-400">- Learn about me</span></div>
              <div class="text-ubt-blue">→ skills    <span class="text-gray-400">- View my technical skills</span></div>
              <div class="text-ubt-blue">→ projects  <span class="text-gray-400">- See my projects</span></div>
              <div class="text-ubt-blue">→ experience <span class="text-gray-400">- View work experience</span></div>
              <div class="text-ubt-blue">→ k8s       <span class="text-gray-400">- Kubernetes expertise</span></div>
              <div class="text-ubt-blue">→ dr        <span class="text-gray-400">- Disaster Recovery info</span></div>
              <div class="text-ubt-blue">→ contact   <span class="text-gray-400">- Get contact information</span></div>
              <div class="text-ubt-blue">→ social    <span class="text-gray-400">- Social media links</span></div>
              <div class="text-ubt-blue">→ whoami    <span class="text-gray-400">- Display user info</span></div>
              <div class="text-ubt-blue">→ date      <span class="text-gray-400">- Show current date/time</span></div>
              <div class="text-ubt-blue">→ banner    <span class="text-gray-400">- Display ASCII banner</span></div>
              <div class="text-ubt-blue">→ ls        <span class="text-gray-400">- List directory contents</span></div>
              <div class="text-ubt-blue">→ pwd       <span class="text-gray-400">- Print working directory</span></div>
              <div class="text-ubt-blue">→ clear     <span class="text-gray-400">- Clear the terminal</span></div>
              <div class="text-ubt-blue">→ exit      <span class="text-gray-400">- Close terminal window</span></div>
            </div>
          </div>
        `;
        break;

      case "about":
        result = `
          <div class="space-y-2">
            
            <div class="font-bold text-white">
              Backend & Cloud-Native Engineer
            </div>

            <div class="text-ubt-blue ml-2">
              → Building Kubernetes operators & control-plane logic
            </div>

            <div class="text-ubt-blue ml-2">
              → Specialized in Disaster Recovery (Failover / Relocation)
            </div>

            <div class="text-ubt-blue ml-2">
              → Multi-cluster orchestration & stateful workload management
            </div>

            <div class="text-ubt-blue ml-2">
              → Storage systems: VolSync, VolumeGroupReplication, Ceph
            </div>

            <div class="text-ubt-blue ml-2">
              → Strong backend foundation (Go, distributed systems, APIs)
            </div>

            <div class="border-b border-gray-600 my-2"></div>

            <div class="text-gray-300 text-sm">
              I focus on building reliable, production-grade systems that handle failure gracefully.
            </div>

          </div>
        `;
        break;

      case "skills":
        result = `
          <div>
            <div class="font-bold text-white mt-2">Core Technologies</div>
            <div class="ml-4 text-ubt-blue">→ Golang</div>
            <div class="ml-4 text-ubt-blue">→ Docker</div>
            <div class="ml-4 text-ubt-blue">→ Kubernetes</div>
            <div class="ml-4 text-ubt-blue">→ Operator-SDK</div>
            <div class="ml-4 text-ubt-blue">→ Java</div>
            <div class="ml-4 text-ubt-blue">→ Spring Boot</div>
            <div class="ml-4 text-ubt-blue">→ React</div>
            <div class="ml-4 text-ubt-blue">→ Node.js</div>
            <div class="ml-4 text-ubt-blue">→ PostgreSQL</div>
            <div class="ml-4 text-ubt-blue">→ RabbitMQ</div>
            <div class="ml-4 text-ubt-blue">→ Elasticsearch</div>
          </div>
        `;
        break;

      case "projects":
        result = `
          <div>
            <div class="font-bold text-white mt-2">Projects</div>
            <div class="ml-4 text-ubt-blue">→ Ramen Operator (Disaster Recovery)</div>
            <div class="ml-4 text-ubt-blue">→ Weatherio (Frontend)</div>
          </div>
        `;
        break;

      case "k8s":
        result = `
          <div>
            <div class="font-bold text-white mt-2">Kubernetes Expertise</div>
            <div class="ml-4 text-ubt-blue">→ CRDs</div>
            <div class="ml-4 text-ubt-blue">→ Controllers</div>
            <div class="ml-4 text-ubt-blue">→ Reconciliation Loops</div>
            <div class="ml-4 text-ubt-blue">→ Finalizers & Lifecycle</div>
            <div class="ml-4 text-ubt-blue">→ Operator Pattern</div>
          </div>
        `;
        break;

      case "dr":
        result = `
          <div>
            <div class="font-bold text-white mt-2">Disaster Recovery</div>
            <div class="ml-4 text-ubt-blue">→ Failover & Relocation</div>
            <div class="ml-4 text-ubt-blue">→ VolumeGroupReplication</div>
            <div class="ml-4 text-ubt-blue">→ Multi-cluster sync</div>
            <div class="ml-4 text-ubt-blue">→ Data replication (VolSync)</div>
          </div>
        `;
        break;

      case "experience":
        result = `
          <div class="space-y-2">
            
            <div class="font-bold text-white mt-2">
              IBM | Software Engineer (Cloud / Kubernetes) | Sep 2024 - Present
            </div>
            <div class="ml-4 text-ubt-blue">→ Kubernetes Operator (Ramen)</div>
            <div class="ml-4 text-ubt-blue">→ Disaster Recovery (Failover / Relocation)</div>
            <div class="ml-4 text-ubt-blue">→ Multi-cluster orchestration</div>
            <div class="ml-4 text-ubt-blue">→ VolSync + VolumeGroupReplication</div>

            <div class="border-b border-gray-600 my-2"></div>

            <div class="font-bold text-white">
              GENPACT | Consultant | May 2023 - Aug 2024
            </div>
            <div class="ml-4 text-ubt-blue">→ IAM migration (Tetra → modern)</div>
            <div class="ml-4 text-ubt-blue">→ Data fix (bad data ↓ 95%)</div>
            <div class="ml-4 text-ubt-blue">→ Infra optimization (cost ↓ 20%)</div>
            <div class="ml-4 text-ubt-blue">→ Endpoint migration (uptime 99.1%)</div>

            <div class="border-b border-gray-600 my-2"></div>

            <div class="font-bold text-white">
              CDK Global | Associate Software Engineer | Jul 2021 - May 2023
            </div>
            <div class="ml-4 text-ubt-blue">→ Spring auth revamp (cost ↓ 40%) ⭐</div>
            <div class="ml-4 text-ubt-blue">→ React dashboard</div>
            <div class="ml-4 text-ubt-blue">→ RabbitMQ async systems</div>
            <div class="ml-4 text-ubt-blue">→ Revenue ↑ 29%</div>

          </div>
        `;
        break;

      case "ls":
        result = this.childDirectories(this.curr_dir_name).join("");
        break;

      case "pwd":
        result = this.current_directory.replace("~", "/home/sahil");
        break;

      case "clear":
        this.reStartTerminal();
        return;

      case "exit":
        $("#close-terminal").trigger("click");
        return;

      case "sudo":
        result = `
          <div>
            <span class="text-red-400">Permission denied.</span><br/>
            Nice try 😏 — root access not granted.
          </div>
        `;
        break;

      case "contact":
        result = `
          <div class="space-y-2">
            <div class="font-bold text-white mt-2">Contact Information</div>
            <div class="ml-4 text-ubt-blue">→ Email: sahil.kumar@example.com</div>
            <div class="ml-4 text-ubt-blue">→ GitHub: github.com/kumarsgoyal</div>
            <div class="ml-4 text-ubt-blue">→ LinkedIn: linkedin.com/in/kumarsgoyal</div>
            <div class="mt-2 text-gray-300 text-sm">Feel free to reach out!</div>
          </div>
        `;
        break;

      case "social":
        result = `
          <div class="space-y-2">
            <div class="font-bold text-white mt-2">Social Links</div>
            <div class="ml-4 text-ubt-blue">→ GitHub: <a href="https://github.com/kumarsgoyal" target="_blank" class="underline">github.com/kumarsgoyal</a></div>
            <div class="ml-4 text-ubt-blue">→ LinkedIn: <a href="https://linkedin.com/in/kumarsgoyal" target="_blank" class="underline">linkedin.com/in/kumarsgoyal</a></div>
            <div class="ml-4 text-ubt-blue">→ Twitter: <a href="https://twitter.com/kumarsgoyal" target="_blank" class="underline">@kumarsgoyal</a></div>
          </div>
        `;
        break;

      case "whoami":
        result = `
          <div class="text-ubt-green">
            kumarsgoyal - Backend & Cloud-Native Engineer<br/>
            <span class="text-gray-300">Building resilient systems with Kubernetes & Go</span>
          </div>
        `;
        break;

      case "date":
        const now = new Date();
        result = `<div class="text-white">${now.toString()}</div>`;
        break;

      case "banner":
        result = `
          <div class="text-ubt-green font-mono whitespace-pre">
   ____        _     _ _   _  __
  / ___|  __ _| |__ (_) | | |/ /   _ _ __ ___   __ _ _ __
  \\___ \\ / _\` | '_ \\| | | | ' / | | | '_ \` _ \\ / _\` | '__|
   ___) | (_| | | | | | | | . \\ |_| | | | | | | (_| | |
  |____/ \\__,_|_| |_|_|_| |_|\\_\\__,_|_| |_| |_|\\__,_|_|

          </div>
          <div class="text-ubt-blue mt-2">
            Welcome to my interactive portfolio! Type <b>help</b> to explore.
          </div>
        `;
        break;

      case "echo":
        const echoText = command.substring(5).trim();
        result = `<div class="text-white">${echoText || ''}</div>`;
        break;

      default:
        result = `<div class="text-red-400">Command '${main}' not found.</div><div class="text-gray-300">Type <b>help</b> to see available commands.</div>`;
    }

    document.getElementById(`row-result-${rowId}`).innerHTML = result;
    this.appendTerminalRow();
  };

  render() {
    return (
      <div
        className="h-full w-full bg-ub-drk-abrgn text-white text-sm font-bold"
        id="terminal-body"
      >
        {this.state.terminal}
      </div>
    );
  }
}

export default Terminal;

export const displayTerminal = (addFolder, openApp) => {
  return <Terminal addFolder={addFolder} openApp={openApp} />;
};
