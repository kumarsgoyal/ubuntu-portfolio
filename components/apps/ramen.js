import React, { Component } from 'react';

export class RamenDashboard extends Component {
  constructor() {
    super();
    this.state = {
      activeTab: 'overview',
    };

    this.drPolicies = [
    {
      name: 'dr-policy-prod',
      schedulingInterval: '5m',
      replicationType: 'async',
      clusters: ['cluster-east', 'cluster-west'],
      status: 'Validated',
    },
    {
      name: 'dr-policy-staging',
      schedulingInterval: '10m',
      replicationType: 'async',
      clusters: ['cluster-north', 'cluster-south'],
      status: 'Validated',
    },
    ];

    this.protectedApps = [
    {
      name: 'busybox-sample',
      namespace: 'busybox-sample',
      preferredCluster: 'cluster-east',
      failoverCluster: 'cluster-west',
      lastSync: '2 min ago',
      status: 'Protected',
      action: 'None',
    },
    {
      name: 'postgresql-app',
      namespace: 'database',
      preferredCluster: 'cluster-west',
      failoverCluster: 'cluster-east',
      lastSync: '5 min ago',
      status: 'Protected',
      action: 'None',
    },
    {
      name: 'webapp-frontend',
      namespace: 'production',
      preferredCluster: 'cluster-east',
      failoverCluster: 'cluster-west',
      lastSync: '1 min ago',
      status: 'FailingOver',
      action: 'Failover',
    },
    ];

    this.replicationStatus = [
    {
      volumeGroup: 'busybox-sample-vrg',
      namespace: 'busybox-sample',
      pvcs: ['data-volume-1', 'data-volume-2'],
      state: 'Primary',
      dataReady: true,
      lastSyncTime: '2m ago',
      lastSyncDuration: '12s',
    },
    {
      volumeGroup: 'postgresql-vrg',
      namespace: 'database',
      pvcs: ['postgres-data'],
      state: 'Secondary',
      dataReady: true,
      lastSyncTime: '5m ago',
      lastSyncDuration: '45s',
    },
    {
      volumeGroup: 'webapp-vrg',
      namespace: 'production',
      pvcs: ['web-data', 'cache-data'],
      state: 'Primary',
      dataReady: true,
      lastSyncTime: '1m ago',
      lastSyncDuration: '8s',
    },
    ];

    this.clusterStatus = [
    {
      name: 'cluster-east',
      role: 'Hub',
      region: 'us-east-1',
      status: 'Ready',
      nodes: 5,
      version: 'v1.28.0',
    },
    {
      name: 'cluster-west',
      role: 'Managed',
      region: 'us-west-2',
      status: 'Ready',
      nodes: 5,
      version: 'v1.28.0',
    },
    {
      name: 'cluster-north',
      role: 'Managed',
      region: 'eu-north-1',
      status: 'Ready',
      nodes: 3,
      version: 'v1.27.0',
    },
    ];

    this.recentOperations = [
    {
      timestamp: '2024-04-23 14:32:15',
      app: 'webapp-frontend',
      operation: 'Failover',
      from: 'cluster-east',
      to: 'cluster-west',
      status: 'InProgress',
      duration: '45s',
    },
    {
      timestamp: '2024-04-23 12:15:42',
      app: 'postgresql-app',
      operation: 'Relocate',
      from: 'cluster-east',
      to: 'cluster-west',
      status: 'Completed',
      duration: '2m 34s',
    },
    {
      timestamp: '2024-04-23 09:20:11',
      app: 'busybox-sample',
      operation: 'Failover',
      from: 'cluster-west',
      to: 'cluster-east',
      status: 'Completed',
      duration: '1m 12s',
    },
    ];
  }

  renderOverview = () => {
    return (
      <div className="p-4 space-y-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm">Protected Apps</div>
            <div className="text-3xl font-bold text-white mt-2">
              {this.protectedApps.length}
            </div>
            <div className="text-green-400 text-xs mt-1">
              {
                this.protectedApps.filter((app) => app.status === 'Protected')
                  .length
              }{' '}
              healthy
            </div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm">DR Policies</div>
            <div className="text-3xl font-bold text-white mt-2">
              {this.drPolicies.length}
            </div>
            <div className="text-green-400 text-xs mt-1">All validated</div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm">Clusters</div>
            <div className="text-3xl font-bold text-white mt-2">
              {this.clusterStatus.length}
            </div>
            <div className="text-green-400 text-xs mt-1">All ready</div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="text-gray-400 text-sm">Active Operations</div>
            <div className="text-3xl font-bold text-yellow-400 mt-2">
              {
                this.recentOperations.filter(
                  (op) => op.status === 'InProgress'
                ).length
              }
            </div>
            <div className="text-gray-400 text-xs mt-1">Ongoing</div>
          </div>
        </div>

        {/* Cluster Topology */}
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">
            Cluster Topology
          </h3>
          <div className="flex justify-around items-center">
            {this.clusterStatus.map((cluster, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl ${
                    cluster.role === 'Hub'
                      ? 'bg-blue-900 border-4 border-blue-500'
                      : 'bg-gray-700 border-2 border-gray-500'
                  }`}
                >
                  ☸️
                </div>
                <div className="mt-2 font-semibold text-white">
                  {cluster.name}
                </div>
                <div className="text-xs text-gray-400">{cluster.role}</div>
                <div className="text-xs text-green-400 mt-1">
                  {cluster.status}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Operations */}
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
          <h3 className="text-lg font-bold text-white mb-4">
            Recent DR Operations
          </h3>
          <div className="space-y-2">
            {this.recentOperations.map((op, index) => (
              <div
                key={index}
                className="bg-gray-900 p-3 rounded border border-gray-700 flex justify-between items-center"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-blue-400">
                      {op.app}
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-yellow-400">{op.operation}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {op.from} → {op.to} | {op.timestamp}
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      op.status === 'Completed'
                        ? 'bg-green-900 text-green-300'
                        : 'bg-yellow-900 text-yellow-300'
                    }`}
                  >
                    {op.status}
                  </span>
                  <div className="text-xs text-gray-400 mt-1">
                    {op.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  renderProtectedApps = () => {
    return (
      <div className="p-4">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Protected Applications</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-yellow-600 hover:bg-yellow-700 text-white rounded text-sm">
              Failover
            </button>
            <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm">
              Relocate
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-700 text-gray-300">
              <tr>
                <th className="px-4 py-3">Application</th>
                <th className="px-4 py-3">Namespace</th>
                <th className="px-4 py-3">Preferred Cluster</th>
                <th className="px-4 py-3">Failover Cluster</th>
                <th className="px-4 py-3">Last Sync</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {this.protectedApps.map((app, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-700 hover:bg-gray-800 text-gray-300"
                >
                  <td className="px-4 py-3 font-semibold text-blue-400">
                    {app.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {app.namespace}
                  </td>
                  <td className="px-4 py-3">{app.preferredCluster}</td>
                  <td className="px-4 py-3">{app.failoverCluster}</td>
                  <td className="px-4 py-3 text-gray-400">{app.lastSync}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        app.status === 'Protected'
                          ? 'bg-green-900 text-green-300'
                          : 'bg-yellow-900 text-yellow-300'
                      }`}
                    >
                      {app.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-yellow-400">{app.action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  renderReplication = () => {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold text-white mb-4">
          Volume Replication Status
        </h2>

        <div className="space-y-3">
          {this.replicationStatus.map((vrg, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700"
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <div className="font-semibold text-blue-400 text-lg">
                    {vrg.volumeGroup}
                  </div>
                  <div className="text-sm text-gray-400">
                    Namespace: {vrg.namespace}
                  </div>
                </div>
                <div className="text-right">
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      vrg.state === 'Primary'
                        ? 'bg-blue-900 text-blue-300'
                        : 'bg-purple-900 text-purple-300'
                    }`}
                  >
                    {vrg.state}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">PVCs</div>
                  <div className="text-white">
                    {vrg.pvcs.map((pvc, i) => (
                      <div key={i} className="font-mono text-xs">
                        • {pvc}
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="text-gray-400">Replication</div>
                  <div className="flex items-center gap-2 mt-1">
                    <span
                      className={`w-2 h-2 rounded-full ${
                        vrg.dataReady ? 'bg-green-500' : 'bg-red-500'
                      }`}
                    ></span>
                    <span className="text-white">
                      {vrg.dataReady ? 'Data Ready' : 'Not Ready'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-gray-700 flex justify-between text-xs text-gray-400">
                <div>Last Sync: {vrg.lastSyncTime}</div>
                <div>Duration: {vrg.lastSyncDuration}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  renderPolicies = () => {
    return (
      <div className="p-4">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">DR Policies</h2>
          <button className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm">
            Create Policy
          </button>
        </div>

        <div className="space-y-3">
          {this.drPolicies.map((policy, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="font-semibold text-blue-400 text-lg">
                  {policy.name}
                </div>
                <span className="px-2 py-1 bg-green-900 text-green-300 rounded text-xs font-semibold">
                  {policy.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-400">Scheduling Interval</div>
                  <div className="text-white font-semibold">
                    {policy.schedulingInterval}
                  </div>
                </div>
                <div>
                  <div className="text-gray-400">Replication Type</div>
                  <div className="text-white font-semibold capitalize">
                    {policy.replicationType}
                  </div>
                </div>
                <div>
                  <div className="text-gray-400">Clusters</div>
                  <div className="text-white">
                    {policy.clusters.map((cluster, i) => (
                      <div key={i} className="text-xs">
                        • {cluster}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  render() {
    return (
      <div className="w-full h-full flex flex-col bg-gray-900 text-white">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-900 to-blue-900 border-b border-gray-700 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🛡️</span>
            <div>
              <div className="font-bold text-xl">Ramen DR Operator</div>
              <div className="text-xs text-gray-300">
                Disaster Recovery Dashboard
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-gray-800 border-b border-gray-700 flex gap-1 px-4">
          {['overview', 'protected-apps', 'replication', 'policies'].map(
            (tab) => (
              <button
                key={tab}
                onClick={() => this.setState({ activeTab: tab })}
                className={`px-4 py-2 capitalize ${
                  this.state.activeTab === tab
                    ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tab.replace('-', ' ')}
              </button>
            )
          )}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto windowMainScreen">
          {this.state.activeTab === 'overview' && this.renderOverview()}
          {this.state.activeTab === 'protected-apps' &&
            this.renderProtectedApps()}
          {this.state.activeTab === 'replication' && this.renderReplication()}
          {this.state.activeTab === 'policies' && this.renderPolicies()}
        </div>
      </div>
    );
  }
}

export default RamenDashboard;

export const displayRamen = () => {
  return <RamenDashboard />;
};
