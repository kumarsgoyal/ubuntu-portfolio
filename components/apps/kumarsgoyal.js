import React, { Component } from "react";
import ReactGA from "react-ga4";

export class AboutSahil extends Component {
  constructor() {
    super();
    this.screens = {};
    this.state = {
      screen: () => {},
      active_screen: "about", // by default 'about' screen is active
      navbar: false,
    };
  }

  componentDidMount() {
    this.screens = {
      about: <About />,
      education: <Education />,
      skills: <Skills />,
      projects: <Projects />,
      resume: <Resume />,
    };

    let lastVisitedScreen = localStorage.getItem("about-section");
    if (lastVisitedScreen === null || lastVisitedScreen === undefined) {
      lastVisitedScreen = "about";
    }

    // focus last visited screen
    this.changeScreen(document.getElementById(lastVisitedScreen));
  }

  changeScreen = (e) => {
    const screen = e.id || e.target.id;

    // store this state
    localStorage.setItem("about-section", screen);

    // google analytics
    ReactGA.send({
      hitType: "pageview",
      page: `/${screen}`,
      title: "Custom Title",
    });

    this.setState({
      screen: this.screens[screen],
      active_screen: screen,
    });
  };

  showNavBar = () => {
    this.setState({ navbar: !this.state.navbar });
  };

  renderNavLinks = () => {
    return (
      <>
        <div
          id="about"
          tabIndex="0"
          onFocus={this.changeScreen}
          className={
            (this.state.active_screen === "about"
              ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95"
              : " hover:bg-gray-50 hover:bg-opacity-5 ") +
            " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"
          }
        >
          <img
            className=" w-3 md:w-4"
            alt="about Sahil"
            src="./themes/kumarsgoyal/status/about.svg"
          />
          <span className=" ml-1 md:ml-2 text-gray-50 ">About Me</span>
        </div>
        <div
          id="education"
          tabIndex="0"
          onFocus={this.changeScreen}
          className={
            (this.state.active_screen === "education"
              ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95"
              : " hover:bg-gray-50 hover:bg-opacity-5 ") +
            " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"
          }
        >
          <img
            className=" w-3 md:w-4"
            alt="Sahil's education"
            src="./themes/kumarsgoyal/status/education.svg"
          />
          <span className=" ml-1 md:ml-2 text-gray-50 ">Education</span>
        </div>
        <div
          id="skills"
          tabIndex="0"
          onFocus={this.changeScreen}
          className={
            (this.state.active_screen === "skills"
              ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95"
              : " hover:bg-gray-50 hover:bg-opacity-5 ") +
            " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"
          }
        >
          <img
            className=" w-3 md:w-4"
            alt="Sahil's skills"
            src="./themes/kumarsgoyal/status/skills.svg"
          />
          <span className=" ml-1 md:ml-2 text-gray-50 ">Skills</span>
        </div>
        <div
          id="projects"
          tabIndex="0"
          onFocus={this.changeScreen}
          className={
            (this.state.active_screen === "projects"
              ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95"
              : " hover:bg-gray-50 hover:bg-opacity-5 ") +
            " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"
          }
        >
          <img
            className=" w-3 md:w-4"
            alt="Sahil's projects"
            src="./themes/kumarsgoyal/status/projects.svg"
          />
          <span className=" ml-1 md:ml-2 text-gray-50 ">Projects</span>
        </div>
        <div
          id="resume"
          tabIndex="0"
          onFocus={this.changeScreen}
          className={
            (this.state.active_screen === "resume"
              ? " bg-ub-orange bg-opacity-100 hover:bg-opacity-95"
              : " hover:bg-gray-50 hover:bg-opacity-5 ") +
            " w-28 md:w-full md:rounded-none rounded-sm cursor-default outline-none py-1.5 focus:outline-none duration-100 my-0.5 flex justify-start items-center pl-2 md:pl-2.5"
          }
        >
          <img
            className=" w-3 md:w-4"
            alt="Sahil's resume"
            src="./themes/kumarsgoyal/status/download.svg"
          />
          <span className=" ml-1 md:ml-2 text-gray-50 ">Resume</span>
        </div>
      </>
    );
  };

  render() {
    return (
      <div className="w-full h-full flex bg-ub-cool-grey text-white select-none relative">
        <div className="md:flex hidden flex-col w-1/4 md:w-1/5 text-sm overflow-y-auto windowMainScreen border-r border-black">
          {this.renderNavLinks()}
        </div>
        <div
          onClick={this.showNavBar}
          className="md:hidden flex flex-col items-center justify-center absolute bg-ub-cool-grey rounded w-6 h-6 top-1 left-1"
        >
          <div className=" w-3.5 border-t border-white"></div>
          <div
            className=" w-3.5 border-t border-white"
            style={{ marginTop: "2pt", marginBottom: "2pt" }}
          ></div>
          <div className=" w-3.5 border-t border-white"></div>
          <div
            className={
              (this.state.navbar
                ? " visible animateShow z-30 "
                : " invisible ") +
              " md:hidden text-xs absolute bg-ub-cool-grey py-0.5 px-1 rounded-sm top-full mt-1 left-0 shadow border-black border border-opacity-20"
            }
          >
            {this.renderNavLinks()}
          </div>
        </div>
        <div className="flex flex-col w-3/4 md:w-4/5 justify-start items-center flex-grow bg-ub-grey overflow-y-auto windowMainScreen">
          {this.state.screen}
        </div>
      </div>
    );
  }
}

export default AboutSahil;

export const displayAboutKumarsgoyal = () => {
  return <AboutSahil />;
};

function About() {
  return (
    <>
      <div className="w-80 md:w-28 my-4 bg-white rounded-full">
        <img
          className="w-full"
          src="./images/logos/kumarsgoyal.png"
          alt="Sahil Kumar Logo"
        />
      </div>

      {/* NAME + ROLE */}
      <div className="mt-4 md:mt-8 text-lg md:text-2xl text-center px-1">
        <div>
          I'm <span className="font-bold">Sahil Kumar</span>
        </div>
        <div className="font-normal ml-1">
          <span className="text-pink-600 font-bold">
            Cloud-Native & Backend Engineer
          </span>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="mt-4 relative md:my-8 pt-px bg-white w-32 md:w-48">
        <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-0"></div>
        <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-0"></div>
      </div>

      {/* DESCRIPTION */}
      <ul className="mt-4 mb-4 leading-tight tracking-tight text-sm md:text-base w-5/6 md:w-3/4 emoji-list">
        <li className="list-pc">
          I work on distributed systems, Kubernetes operators, and cloud-native
          infrastructure.
        </li>

        <li className="mt-3 list-building">
          Currently focused on storage orchestration, replication, and disaster
          recovery across multi-cluster environments.
        </li>

        <li className="mt-3 list-star">
          I like building systems that are reliable, scalable, and actually
          solve real-world problems.
        </li>

        <li className="mt-3 list-arrow">
          Reach out at{" "}
          <a className="text-underline" href="mailto:kumar.sgoyal@gmail.com">
            <u>@kumar.sgoyal@gmail.com</u>
          </a>
        </li>
      </ul>
    </>
  );
}

function Education() {
  return (
    <>
      <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
        Education
        <div className="absolute pt-px bg-white mt-px top-full w-full">
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
        </div>
      </div>
      <ul className=" w-10/12  mt-4 ml-4 px-0 md:px-1">
        <li className="list-disc mb-4">
          <div className=" text-lg md:text-xl text-left font-bold leading-tight">
            Chitkara University (Punjab)
          </div>
          <div className=" text-sm text-gray-400 mt-0.5">2017 - 2021</div>
          <div className=" text-sm md:text-base">B.E. Computer Science</div>
        </li>
      </ul>
    </>
  );
}

function Skills() {
  return (
    <>
      <div className="font-medium relative text-2xl mt-2 md:mt-4 mb-4">
        Technical Skills
        <div className="absolute pt-px bg-white mt-px top-full w-full">
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
        </div>
      </div>

      {/* CLEAN, NO-BS DESCRIPTION */}
      <ul className="tracking-tight text-sm md:text-base w-10/12 emoji-list">
        <li className="list-arrow mt-4">
          Building distributed systems, Kubernetes controllers, and cloud-native
          infrastructure.
        </li>
        <li className="list-arrow mt-4">
          Focused on scalability, reliability, and multi-cluster storage &
          disaster recovery.
        </li>
      </ul>

      {/* HEADERS */}
      <div className="w-full md:w-10/12 flex mt-6">
        <div className="text-center w-1/2 font-bold">Core Stack</div>
        <div className="text-center w-1/2 font-bold">Infra & Tooling</div>
      </div>

      <div className="w-full md:w-10/12 flex justify-center items-start text-center">
        {/* CORE STACK */}
        <div className="px-2 w-1/2">
          <div className="flex flex-wrap justify-center mt-3">
            <img className="m-1" src="./icons/golang.svg" alt="Go" width="50" />
            <img className="m-1" src="./icons/java.svg" alt="Java" width="50" />
            <img
              className="m-1"
              src="./icons/spring.svg"
              alt="Spring"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/js.svg"
              alt="JavaScript"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/react.svg"
              alt="React"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/nodejs.svg"
              alt="Node.js"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/postgres.svg"
              alt="Postgres"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/rabbitmq.svg"
              alt="RabbitMQ"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/elasticsearch.svg"
              alt="Elasticsearch"
              width="50"
            />
          </div>
        </div>

        {/* INFRA */}
        <div className="px-2 w-1/2">
          <div className="flex flex-wrap justify-center mt-3">
            <img
              className="m-1"
              src="./icons/kubernetes.svg"
              alt="Kubernetes"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/docker.svg"
              alt="Docker"
              width="50"
            />
            <img className="m-1" src="./icons/aws.svg" alt="AWS" width="50" />
            <img
              className="m-1"
              src="./icons/linux.svg"
              alt="Linux"
              width="50"
            />
            <img className="m-1" src="./icons/bash.svg" alt="Bash" width="50" />
            <img className="m-1" src="./icons/git.svg" alt="Git" width="50" />
            <img
              className="m-1"
              src="./icons/github.svg"
              alt="GitHub"
              width="50"
            />
            <img
              className="m-1"
              src="./icons/postman.svg"
              alt="Postman"
              width="50"
            />
          </div>
        </div>
      </div>

      {/* STRONG CLOSING LINE */}
      <ul className="tracking-tight text-sm md:text-base w-10/12 emoji-list mt-6">
        <li className="list-arrow mt-4">
          Built Kubernetes operators and worked on storage replication,
          failover, and multi-cluster orchestration.
        </li>
      </ul>
    </>
  );
}

function Projects() {
  const project_list = [
    {
      name: "RamenDR",
      link: "https://github.com/kumarsgoyal/ramen",
      description: [
        "RamenDR is a Kubernetes operator for orchestrating disaster recovery across multi-cluster environments using Open Cluster Management (OCM). It manages workload protection, failover, and placement across clusters.",
        "Contributed features like scale hook support, Submariner toggle, failover/relocation validation, and PVC removal from consistency groups to improve reliability and operational flexibility.",
      ],
      domains: ["Go", "Kubernetes"],
    },
    {
      name: "Weatherio",
      link: "https://weatherio-vercel.vercel.app/",
      description: [
        "Built a real-time weather application using React/Next.js that fetches live weather data from the OpenWeather API.",
        "Designed a responsive UI with dynamic updates based on current conditions, improving user experience and data visualization.",
      ],
      domains: ["Next.js", "CSS"],
    },
  ];

  const tag_colors = {
    javascript: "yellow-300",
    firebase: "red-600",
    firestore: "red-500",
    "firebase auth": "red-400",
    "chrome-extension": "yellow-400",
    flutter: "blue-400",
    dart: "blue-500",
    "react-native": "purple-500",
    html5: "pink-600",
    sass: "pink-400",
    tensorflow: "yellow-600",
    django: "green-600",
    python: "green-200",
    "codeforces-api": "gray-300",
    tailwindcss: "blue-300",
    "next.js": "purple-600",
  };

  return (
    <>
      <div className=" font-medium relative text-2xl mt-2 md:mt-4 mb-4">
        Projects
        <div className="absolute pt-px bg-white mt-px top-full w-full">
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 left-full"></div>
          <div className="bg-white absolute rounded-full p-0.5 md:p-1 top-0 transform -translate-y-1/2 right-full"></div>
        </div>
      </div>
      <img
        className="w-80 md:w-80 my-1"
        src="./images/projects/projectbg.png"
        alt=""
      />

      {project_list.map((project, index) => {
        const projectNameFromLink = project.link.split("/");
        const projectName = projectNameFromLink[projectNameFromLink.length - 1];
        return (
          <a
            key={index}
            href={project.link}
            target="_blank"
            rel="noreferrer"
            className="flex w-full flex-col px-4"
          >
            <div className="w-full py-1 px-2 my-2 border border-gray-50 border-opacity-10 rounded hover:bg-gray-50 hover:bg-opacity-5 cursor-pointer">
              <div className="flex flex-wrap justify-between items-center">
                <div className="flex justify-center items-center">
                  <div className=" text-base md:text-lg mr-2">
                    {project.name.toLowerCase()}
                  </div>
                </div>
                <div className="text-gray-300 font-light text-sm">
                  {project.date}
                </div>
              </div>
              <ul className=" tracking-normal leading-tight text-sm font-light ml-4 mt-1">
                {project.description.map((desc, index) => {
                  return (
                    <li key={index} className="list-disc mt-1 text-gray-100">
                      {desc}
                    </li>
                  );
                })}
              </ul>
              <div className="flex flex-wrap items-start justify-start text-xs py-2">
                {project.domains
                  ? project.domains.map((domain, index) => {
                      const borderColorClass = `border-${tag_colors[domain]}`;
                      const textColorClass = `text-${tag_colors[domain]}`;

                      return (
                        <span
                          key={index}
                          className={`px-1.5 py-0.5 w-max border ${borderColorClass} ${textColorClass} m-1 rounded-full`}
                        >
                          {domain}
                        </span>
                      );
                    })
                  : null}
              </div>
            </div>
          </a>
        );
      })}
    </>
  );
}

function Resume() {
  return (
    <iframe
      className="h-full w-full"
      src="./files/Sahil-Resume.pdf"
      title="sahil resume"
      frameBorder="0"
    ></iframe>
  );
}
