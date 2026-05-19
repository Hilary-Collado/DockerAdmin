// index.js
import Docker from "dockerode";

const docker = new Docker({ socketPath: "//./pipe/docker_engine" });

const printContainerNames = async () => { 
  try {
    const containers = await docker.listContainers({ all: true });

    console.log(`${`Contenedores Docker:`.padStart(35)}\n`);
    console.log(
      `${`Nombre:`.padEnd(21)}  |  ${`Estado:`.padEnd(12)}  |  ${`Puerto:`.padEnd(10)}`,
    );
    console.log(`--------------------------------------------------`);

    containers.forEach((containerInfo) => {
      const name = containerInfo.Names[0].replace("/", "");
      console.log(
        `${name.padEnd(21)}  |  ${containerInfo.State}      |  ${containerInfo.Ports[0]?.PublicPort || "N/A"}`,
      );
    });
  } catch (error) {
    console.error("Error al conectar con Docker:", error);
  }
};

printContainerNames();
