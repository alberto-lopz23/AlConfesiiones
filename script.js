// Simulación de nuevas confesiones cada 10 segundos
    const confesiones = document.getElementById('confesiones');
    const nuevasConfesiones = [
      "Me quedé dormido en clase y nadie se dio cuenta",
      "Robé un lápiz en la oficina",
      "Hice trampa en un juego y me sentí mal",
    ];

    setInterval(() => {
      const index = Math.floor(Math.random() * nuevasConfesiones.length);
      const div = document.createElement('div');
      div.className = 'confesion';
      div.textContent = nuevasConfesiones[index];
      confesiones.appendChild(div);
      confesiones.scrollTop = confesiones.scrollHeight; // autoscroll
    }, 10000);