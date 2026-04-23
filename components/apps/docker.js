import React, { Component } from 'react';

export class DockerDesktop extends Component {
  constructor() {
    super();
    this.state = {
      activeTab: 'containers',
    };

    this.containers = [
    {
      id: 'a1b2c3d4e5f6',
      name: 'ramen-hub-operator',
      image: 'quay.io/ramendr/ramen-operator:latest',
      status: 'running',
      uptime: '2 hours',
      ports: '8080->8080',
      cpu: '2.5%',
      memory: '256 MB',
    },
    {
      id: 'f6e5d4c3b2a1',
      name: 'volsync-controller',
      image: 'quay.io/backube/volsync:latest',
      status: 'running',
      uptime: '3 hours',
      ports: '9090->9090',
      cpu: '1.2%',
      memory: '128 MB',
    },
    {
      id: 'b3c4d5e6f7a8',
      name: 'ceph-rbd-mirror',
      image: 'quay.io/ceph/ceph:latest',
      status: 'running',
      uptime: '5 hours',
      ports: '6789->6789',
      cpu: '3.8%',
      memory: '512 MB',
    },
    {
      id: 'c5d6e7f8a9b0',
      name: 'prometheus',
      image: 'prom/prometheus:latest',
      status: 'running',
      uptime: '1 day',
      ports: '9091->9090',
      cpu: '1.5%',
      memory: '384 MB',
    },
    {
      id: 'd7e8f9a0b1c2',
      name: 'grafana',
      image: 'grafana/grafana:latest',
      status: 'stopped',
      uptime: '-',
      ports: '-',
      cpu: '0%',
      memory: '0 MB',
    },
    ];

    this.images = [
    {
      repository: 'quay.io/ramendr/ramen-operator',
      tag: 'latest',
      id: 'sha256:a1b2c3d4',
      size: '245 MB',
      created: '2 days ago',
    },
    {
      repository: 'quay.io/backube/volsync',
      tag: 'latest',
      id: 'sha256:f6e5d4c3',
      size: '156 MB',
      created: '5 days ago',
    },
    {
      repository: 'quay.io/ceph/ceph',
      tag: 'latest',
      id: 'sha256:b3c4d5e6',
      size: '892 MB',
      created: '1 week ago',
    },
    {
      repository: 'prom/prometheus',
      tag: 'latest',
      id: 'sha256:c5d6e7f8',
      size: '201 MB',
      created: '3 days ago',
    },
    {
      repository: 'grafana/grafana',
      tag: 'latest',
      id: 'sha256:d7e8f9a0',
      size: '312 MB',
      created: '1 week ago',
    },
    ];
  }

  renderContainers = () => {
    return (
      <div className="p-4">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Containers</h2>
          <div className="flex gap-2">
            <button className="px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm">
              Start
            </button>
            <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm">
              Stop
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-700 text-gray-300">
              <tr>
                <th className="px-4 py-3">Container ID</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Image</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Uptime</th>
                <th className="px-4 py-3">Ports</th>
                <th className="px-4 py-3">CPU</th>
                <th className="px-4 py-3">Memory</th>
              </tr>
            </thead>
            <tbody>
              {this.containers.map((container, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-700 hover:bg-gray-800 text-gray-300"
                >
                  <td className="px-4 py-3 font-mono text-xs">
                    {container.id.substring(0, 12)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-blue-400">
                    {container.name}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {container.image}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        container.status === 'running'
                          ? 'bg-green-900 text-green-300'
                          : 'bg-gray-700 text-gray-400'
                      }`}
                    >
                      {container.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{container.uptime}</td>
                  <td className="px-4 py-3 font-mono text-xs">
                    {container.ports}
                  </td>
                  <td className="px-4 py-3">{container.cpu}</td>
                  <td className="px-4 py-3">{container.memory}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-gray-400">
          Showing {this.containers.length} containers (
          {this.containers.filter((c) => c.status === 'running').length}{' '}
          running)
        </div>
      </div>
    );
  };

  renderImages = () => {
    return (
      <div className="p-4">
        <div className="mb-4 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Images</h2>
          <button className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-sm">
            Remove
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-700 text-gray-300">
              <tr>
                <th className="px-4 py-3">Repository</th>
                <th className="px-4 py-3">Tag</th>
                <th className="px-4 py-3">Image ID</th>
                <th className="px-4 py-3">Size</th>
                <th className="px-4 py-3">Created</th>
              </tr>
            </thead>
            <tbody>
              {this.images.map((image, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-700 hover:bg-gray-800 text-gray-300"
                >
                  <td className="px-4 py-3 font-mono text-xs">
                    {image.repository}
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 bg-blue-900 text-blue-300 rounded text-xs font-semibold">
                      {image.tag}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs">{image.id}</td>
                  <td className="px-4 py-3">{image.size}</td>
                  <td className="px-4 py-3 text-gray-400">{image.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 text-xs text-gray-400">
          Total images: {this.images.length} | Disk usage:{' '}
          {this.images.reduce(
            (acc, img) => acc + parseInt(img.size.split(' ')[0]),
            0
          )}{' '}
          MB
        </div>
      </div>
    );
  };

  renderStats = () => {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold text-white mb-4">Container Stats</h2>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Total Containers</div>
            <div className="text-3xl font-bold text-white">
              {this.containers.length}
            </div>
            <div className="text-green-400 text-xs mt-1">
              {this.containers.filter((c) => c.status === 'running').length}{' '}
              running
            </div>
          </div>

          <div className="bg-gray-800 p-4 rounded-lg">
            <div className="text-gray-400 text-sm">Total Images</div>
            <div className="text-3xl font-bold text-white">
              {this.images.length}
            </div>
            <div className="text-blue-400 text-xs mt-1">
              {this.images.reduce(
                (acc, img) => acc + parseInt(img.size.split(' ')[0]),
                0
              )}{' '}
              MB
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {this.containers
            .filter((c) => c.status === 'running')
            .map((container, index) => (
              <div key={index} className="bg-gray-800 p-4 rounded-lg">
                <div className="font-semibold text-blue-400 mb-2">
                  {container.name}
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-400">CPU Usage</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{
                            width: container.cpu,
                          }}
                        ></div>
                      </div>
                      <span className="text-white">{container.cpu}</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-400">Memory</div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{
                            width: `${
                              (parseInt(container.memory) / 512) * 100
                            }%`,
                          }}
                        ></div>
                      </div>
                      <span className="text-white">{container.memory}</span>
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
        <div className="bg-gray-800 border-b border-gray-700 px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🐳</span>
            <span className="font-bold text-lg">Docker Desktop</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-gray-800 border-b border-gray-700 flex gap-1 px-4">
          {['containers', 'images', 'stats'].map((tab) => (
            <button
              key={tab}
              onClick={() => this.setState({ activeTab: tab })}
              className={`px-4 py-2 capitalize ${
                this.state.activeTab === tab
                  ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto windowMainScreen">
          {this.state.activeTab === 'containers' && this.renderContainers()}
          {this.state.activeTab === 'images' && this.renderImages()}
          {this.state.activeTab === 'stats' && this.renderStats()}
        </div>
      </div>
    );
  }
}

export default DockerDesktop;

export const displayDocker = () => {
  return <DockerDesktop />;
};
