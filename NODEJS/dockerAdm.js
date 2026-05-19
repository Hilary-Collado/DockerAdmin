import {exec} from 'node:child_process'; 

exec('docker ps', (error, stdout, stderr) => {
  if (error) {
    console.error(`Error al ejecutar el comando: ${error.message}`);
    return;
  }
  if (stderr) {
    console.error(`Error en la salida del comando: ${stderr}`);
    return;
  }
  console.log(`Contenedores activos:\n${stdout}`);

});

