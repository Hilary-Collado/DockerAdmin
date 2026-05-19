const net = import('net');

const findPort = (desiredPort) =>{
    return new Promise((resolve, reject) => {
        const server = net.createServer();

        server.listen(desiredPort, () => {
            const port = server.address().port;
            server.close(() => {
                resolve(port);
            });
        });

        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                findPort(0).then(port => resolve(port)).catch(reject); 
            }
        })
    });
}