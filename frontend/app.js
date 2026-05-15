async function carregar() {

  const cpu = await fetch('http://localhost:4000/cpu');
  const cpuData = await cpu.json();

  document.getElementById('cpu').innerText =
    cpuData.cpu;


  const memory = await fetch('http://localhost:4000/memory');
  const memoryData = await memory.json();

  document.getElementById('memory').innerText =
    memoryData.memory;


  const disk = await fetch('http://localhost:4000/disk');
  const diskData = await disk.json();

  document.getElementById('disk').innerText =
    diskData.disk;


  const uptime = await fetch('http://localhost:4000/uptime');
  const uptimeData = await uptime.json();

  document.getElementById('uptime').innerText =
    uptimeData.uptime;


  const containers = await fetch('http://localhost:4000/containers');
  const containersData = await containers.json();

  document.getElementById('containers').innerText =
    containersData.containers;
}

carregar();

setInterval(carregar, 5000);
