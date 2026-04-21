import React, { Component } from "react";
import $ from "jquery";
import { create, all } from "mathjs";

// Create math instance + scope for variables
const math = create(all);
const scope = {};

export class Calc extends Component {
  constructor() {
    super();
    this.cursor = "";
    this.terminal_rows = 2;
    this.prev_commands = [];
    this.commands_index = -1;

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
    $("#calculator-body").empty();
    this.setState({ terminal: [] }, () => {
      this.appendTerminalRow();
    });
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
        <div className="flex p-2 text-ubt-grey opacity-100 mt-1 float-left font-normal"></div>

        <div className="flex w-full h-5">
          <div className="flex text-ubt-green h-1 mr-2">{"kumarsgoyal@"}</div>

          <div
            id="cmd"
            onClick={this.focusCursor}
            className="bg-transperent relative flex-1 overflow-hidden"
          >
            <span
              id={`show-calculator-${id}`}
              className="float-left whitespace-pre pb-1 opacity-100 font-normal tracking-wider"
            ></span>

            <div
              id={`cursor-${id}`}
              className="float-left mt-1 w-1.5 h-3.5 bg-white"
            ></div>

            <input
              id={`calculator-input-${id}`}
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

        <div
          id={`row-calculator-result-${id}`}
          className={"my-2 font-normal"}
        ></div>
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

    $(`input#calculator-input-${id}`).trigger("focus");

    $(`input#calculator-input-${id}`).on("input", function () {
      $(`#show-calculator-${id}`).text($(this).val());
    });

    this.cursor = window.setInterval(function () {
      const el = $(`#cursor-${id}`);
      el.css({
        visibility: el.css("visibility") === "visible" ? "hidden" : "visible",
      });
    }, 500);
  };

  stopCursor = (id) => {
    clearInterval(this.cursor);
    $(`#cursor-${id}`).css({ visibility: "visible" });
  };

  removeCursor = (id) => {
    this.stopCursor(id);
    $(`#cursor-${id}`).css({ display: "none" });
  };

  clearInput = (id) => {
    $(`input#calculator-input-${id}`).trigger("blur");
  };

  checkKey = (e) => {
    if (e.key === "Enter") {
      let terminal_row_id = $(e.target).data("row-id");
      let command = $(`input#calculator-input-${terminal_row_id}`).val().trim();

      this.removeCursor(terminal_row_id);

      if (command.length !== 0) {
        this.handleCommands(command, terminal_row_id);
        this.prev_commands.push(command);
        this.commands_index = this.prev_commands.length - 1;
      } else {
        this.appendTerminalRow();
      }

      this.clearInput(terminal_row_id);
    } else if (e.key === "ArrowUp") {
      let prev_command =
        this.commands_index <= -1
          ? ""
          : this.prev_commands[this.commands_index];

      let terminal_row_id = $(e.target).data("row-id");
      $(`input#calculator-input-${terminal_row_id}`).val(prev_command);
      $(`#show-calculator-${terminal_row_id}`).text(prev_command);

      this.commands_index--;
    } else if (e.key === "ArrowDown") {
      let prev_command;

      if (this.commands_index <= -1) this.commands_index = 0;

      if (this.commands_index >= this.prev_commands.length) return;

      prev_command = this.prev_commands[this.commands_index] || "";

      let terminal_row_id = $(e.target).data("row-id");
      $(`input#calculator-input-${terminal_row_id}`).val(prev_command);
      $(`#show-calculator-${terminal_row_id}`).text(prev_command);

      this.commands_index++;
    }
  };

  closeTerminal = () => {
    $("#close-calc").trigger("click");
  };

  handleCommands = (command, rowId) => {
    let result = "";

    switch (command.split(" ")[0]) {
      case "clear":
        this.reStartTerminal();
        return;

      case "exit":
        this.closeTerminal();
        return;

      case "help":
        result = "Commands: + - * / ^, sqrt(), pi, etc. | clear | exit";
        break;

      default:
        result = this.evaluateExp(command);
    }

    document.getElementById(`row-calculator-result-${rowId}`).innerHTML =
      result;

    this.appendTerminalRow();
  };

  // ✅ SAFE mathjs evaluation
  evaluateExp = (command) => {
    try {
      return math.evaluate(command, scope);
    } catch (e) {
      return "Invalid Expression";
    }
  };

  render() {
    return (
      <div className="h-full w-full bg-ub-drk-abrgn text-ubt-grey opacity-100 p-1 float-left font-normal">
        <div>C-style calculator (mathjs powered)</div>
        <div>Type "help" for commands</div>
        <div>Type "clear" to reset | "exit" to close</div>

        <div
          className="text-white text-sm font-bold bg-ub-drk-abrgn"
          id="calculator-body"
        >
          {this.state.terminal}
        </div>
      </div>
    );
  }
}

export default Calc;

export const displayTerminalCalc = (addFolder, openApp) => {
  return <Calc addFolder={addFolder} openApp={openApp} />;
};
