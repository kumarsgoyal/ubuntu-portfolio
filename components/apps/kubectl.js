import React, { Component } from "react";
import $ from "jquery";

export class KubectlTerminal extends Component {
  constructor() {
    super();
    this.cursor = "";
    this.terminal_rows = 1;
    this.current_context = "cluster-east";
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
    $("#kubectl-terminal-body").empty();

    setTimeout(() => {
      document.getElementById("kubectl-terminal-body").innerHTML += `
        <div class="mb-2 text-green-400">
          ☸️ Kubectl Terminal - Ramen DR Operator <br/>
          Context: <span class="text-blue-400">${this.current_context}</span><br/>
          Type <b class="text-yellow-400">help</b> to see available commands.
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
            <div className="text-green-400">kubectl</div>
            <div className="text-white mx-px font-medium">@</div>
            <div className="text-blue-400">{this.current_context}</div>
            <div className="text-white mx-px font-medium mr-1">$</div>
          </div>
          <div
            id="cmd"
            onClick={this.focusCursor}
            className="bg-transparent relative flex-1 overflow-hidden"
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
              id={`kubectl-input-${id}`}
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
    $(`input#kubectl-input-${id}`).trigger("focus");

    $(`input#kubectl-input-${id}`).on("input", function () {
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
    $(`input#kubectl-input-${id}`).trigger("blur");
  };

  checkKey = (e) => {
    const id = $(e.target).data("row-id");

    if (e.key === "Enter") {
      const command = $(`input#kubectl-input-${id}`).val().trim();
      if (!command) return;

      this.removeCursor(id);
      this.handleCommands(command, id);

      this.prev_commands.push(command);
      this.commands_index = this.prev_commands.length - 1;

      this.clearInput(id);
    } else if (e.key === "ArrowUp") {
      const cmd =
        this.commands_index >= 0 ? this.prev_commands[this.commands_index] : "";

      $(`input#kubectl-input-${id}`).val(cmd);
      $(`#show-${id}`).text(cmd);
      this.commands_index--;
    } else if (e.key === "ArrowDown") {
      if (this.commands_index < this.prev_commands.length - 1) {
        this.commands_index++;
      }

      const cmd = this.prev_commands[this.commands_index] || "";
      $(`input#kubectl-input-${id}`).val(cmd);
      $(`#show-${id}`).text(cmd);
    }
  };

  handleCommands = (command, rowId) => {
    let result = "";

    // Simulate kubectl commands
    if (command === "help") {
      result = `
        <div class="space-y-2">
          <div class="font-bold text-yellow-400">Quick Commands:</div>
          <div class="ml-4 text-blue-400">→ pods                    <span class="text-gray-400">- List all pods</span></div>
          <div class="ml-4 text-blue-400">→ drpc                    <span class="text-gray-400">- List DRPlacementControl</span></div>
          <div class="ml-4 text-blue-400">→ drpolicy                <span class="text-gray-400">- List DR Policies</span></div>
          <div class="ml-4 text-blue-400">→ vrg                     <span class="text-gray-400">- List VolumeReplicationGroups</span></div>
          <div class="ml-4 text-blue-400">→ drclusters              <span class="text-gray-400">- List DR Clusters</span></div>
          <div class="ml-4 text-blue-400">→ ramen-logs              <span class="text-gray-400">- Show Ramen operator logs</span></div>
          <div class="ml-4 text-blue-400">→ context                 <span class="text-gray-400">- Show current context</span></div>
          <div class="ml-4 text-blue-400">→ switch &lt;cluster&gt;       <span class="text-gray-400">- Switch context</span></div>
          <div class="ml-4 text-blue-400">→ clear                   <span class="text-gray-400">- Clear terminal</span></div>
        </div>
      `;
    } else if (command === "pods" || command === "kubectl get pods -A") {
      result = `
        <div class="font-mono text-xs">
          <div class="text-gray-400 mb-1">NAMESPACE          NAME                                      READY   STATUS    AGE</div>
          <div>ramen-system       ramen-hub-operator-5d7f8b9c4d-xyz12      1/1     Running   2h</div>
          <div>ramen-system       ramen-dr-cluster-operator-7c9d8-abc34   1/1     Running   2h</div>
          <div>open-cluster-mgmt  volsync-addon-controller-6b8c7d-def56   1/1     Running   3h</div>
          <div>busybox-sample     busybox-deployment-5d8c9f-ghi78          1/1     Running   1h</div>
          <div>database           postgresql-0                              1/1     Running   5h</div>
        </div>
      `;
    } else if (command === "drpc" || command === "kubectl get drpc -A") {
      result = `
        <div class="font-mono text-xs">
          <div class="text-gray-400 mb-1">NAMESPACE          NAME                PREFERREDCLUSTER   FAILOVERCLUSTER   ACTION    STATUS</div>
          <div>busybox-sample     busybox-drpc        cluster-east       cluster-west      -         <span class="text-green-400">Protected</span></div>
          <div>database           postgresql-drpc     cluster-west       cluster-east      -         <span class="text-green-400">Protected</span></div>
          <div>production         webapp-drpc         cluster-east       cluster-west      Failover  <span class="text-yellow-400">FailingOver</span></div>
        </div>
      `;
    } else if (command === "drpolicy" || command === "kubectl get drpolicy") {
      result = `
        <div class="font-mono text-xs">
          <div class="text-gray-400 mb-1">NAME                SCHEDULING   REPLICATION   STATUS</div>
          <div>dr-policy-prod      5m           async         <span class="text-green-400">Validated</span></div>
          <div>dr-policy-staging   10m          async         <span class="text-green-400">Validated</span></div>
        </div>
      `;
    } else if (command === "vrg" || command === "kubectl get vrg -A") {
      result = `
        <div class="font-mono text-xs">
          <div class="text-gray-400 mb-1">NAMESPACE          NAME                    STATE      DATA-READY   LAST-SYNC</div>
          <div>busybox-sample     busybox-sample-vrg      Primary    True         2m</div>
          <div>database           postgresql-vrg          Secondary  True         5m</div>
          <div>production         webapp-vrg              Primary    True         1m</div>
        </div>
      `;
    } else if (command === "drclusters" || command === "kubectl get drclusters") {
      result = `
        <div class="font-mono text-xs">
          <div class="text-gray-400 mb-1">NAME             REGION          STATUS</div>
          <div>cluster-east     us-east-1       <span class="text-green-400">Ready</span></div>
          <div>cluster-west     us-west-2       <span class="text-green-400">Ready</span></div>
          <div>cluster-north    eu-north-1      <span class="text-green-400">Ready</span></div>
        </div>
      `;
    } else if (command === "ramen-logs") {
      result = `
        <div class="font-mono text-xs text-gray-300">
          <div>2024-04-23T14:32:15Z INFO  Reconciling DRPlacementControl webapp-drpc</div>
          <div>2024-04-23T14:32:16Z INFO  Initiating failover from cluster-east to cluster-west</div>
          <div>2024-04-23T14:32:18Z INFO  VolumeReplicationGroup promoted to Primary</div>
          <div>2024-04-23T14:32:20Z INFO  Application workload relocated successfully</div>
          <div class="text-green-400">2024-04-23T14:32:22Z INFO  Failover operation in progress...</div>
        </div>
      `;
    } else if (command === "context") {
      result = `
        <div class="text-blue-400">Current context: <span class="text-white">${this.current_context}</span></div>
      `;
    } else if (command.startsWith("switch ")) {
      const newContext = command.split(" ")[1];
      if (["cluster-east", "cluster-west", "cluster-north"].includes(newContext)) {
        this.current_context = newContext;
        result = `<div class="text-green-400">Switched to context: ${newContext}</div>`;
      } else {
        result = `<div class="text-red-400">Error: Context '${newContext}' not found</div>`;
      }
    } else if (command === "clear") {
      this.reStartTerminal();
      return;
    } else if (command.startsWith("kubectl describe drpc")) {
      result = `
        <div class="font-mono text-xs">
          <div class="text-yellow-400">Name:         webapp-drpc</div>
          <div class="text-yellow-400">Namespace:    production</div>
          <div class="mt-2 text-gray-400">Spec:</div>
          <div class="ml-4">PreferredCluster:  cluster-east</div>
          <div class="ml-4">FailoverCluster:   cluster-west</div>
          <div class="ml-4">Action:            Failover</div>
          <div class="mt-2 text-gray-400">Status:</div>
          <div class="ml-4 text-yellow-400">Phase:             FailingOver</div>
          <div class="ml-4">LastUpdateTime:    2024-04-23T14:32:22Z</div>
        </div>
      `;
    } else if (command.startsWith("kubectl")) {
      result = `
        <div class="text-gray-400">
          Executing: <span class="text-white">${command}</span><br/>
          <span class="text-yellow-400">Tip:</span> Try shorthand commands like 'drpc', 'pods', 'vrg', etc.
        </div>
      `;
    } else {
      result = `
        <div class="text-red-400">
          Command '${command}' not recognized.<br/>
          Type <span class="text-yellow-400">help</span> for available commands.
        </div>
      `;
    }

    document.getElementById(`row-result-${rowId}`).innerHTML = result;
    this.appendTerminalRow();
  };

  render() {
    return (
      <div className="w-full h-full flex flex-col bg-gray-900 text-white">
        {/* Header */}
        <div className="bg-blue-900 border-b border-blue-700 px-4 py-2 flex items-center gap-2">
          <span className="text-2xl">☸️</span>
          <div>
            <div className="font-bold">Kubectl Terminal</div>
            <div className="text-xs text-blue-200">
              Context: {this.current_context}
            </div>
          </div>
        </div>

        {/* Terminal Body */}
        <div
          className="flex-1 overflow-y-auto p-4 text-sm font-mono windowMainScreen"
          id="kubectl-terminal-body"
        >
          {this.state.terminal}
        </div>
      </div>
    );
  }
}

export default KubectlTerminal;

export const displayKubectl = () => {
  return <KubectlTerminal />;
};
