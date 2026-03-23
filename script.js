const cube = document.getElementById('cube');
const wrapper = document.getElementById('wrapper');
const resetBtn = document.getElementById('resetBtn');

// Aumente este valor para afastar mais os cubinhos (90 = colados, 120 = bem espaçados)
const spacing = 110; 

// 1. Gerar os 27 cubinhos
for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
            const subCube = document.createElement('div');
            subCube.className = 'sub-cube';
            
            // Posicionamento com o novo espaçamento
            subCube.style.transform = `translate3d(${x * spacing}px, ${y * spacing}px, ${z * spacing}px)`;

            ['front', 'back', 'right', 'left', 'top', 'bottom'].forEach(f => {
                const face = document.createElement('div');
                face.className = `face ${f}`;
                subCube.appendChild(face);
            });
            cube.appendChild(subCube);
        }
    }
}

// 2. Estados de Interação
let isDragging = false;
let isMoving = false;
let startX, startY;
let rotX = -30, rotY = 45; 
let posX = 0, posY = 0;

// 3. Eventos de Mouse
document.addEventListener('mousedown', (e) => {
    isDragging = true;
    startX = e.clientX;
    startY = e.clientY;
    isMoving = e.shiftKey; 
    cube.style.cursor = isMoving ? 'move' : 'grabbing';
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (isMoving) {
        posX += dx;
        posY += dy;
        wrapper.style.transform = `translate(${posX}px, ${posY}px)`;
    } else {
        rotY += dx * 0.5;
        rotX -= dy * 0.5;
        cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    }

    startX = e.clientX;
    startY = e.clientY;
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    cube.style.cursor = 'grab';
});

// 4. Centralizar
resetBtn.addEventListener('click', () => {
    rotX = -30; rotY = 45;
    posX = 0; posY = 0;
    
    cube.style.transition = 'transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
    wrapper.style.transition = 'transform 0.6s ease';
    
    cube.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    wrapper.style.transform = `translate(${posX}px, ${posY}px)`;

    setTimeout(() => {
        cube.style.transition = 'none';
        wrapper.style.transition = 'none';
    }, 600);
});