function loadItems() {
    const positions = [[2,0,2], [-2,0,3], [1,0,-3]];
    const items = [];

    positions.forEach((pos, i) => {
        const geometry = new THREE.BoxGeometry(0.5,0.5,0.5);
        const material = new THREE.MeshStandardMaterial({color:0xff0000});
        const mesh = new THREE.Mesh(geometry, material);
        mesh.position.set(...pos);
        items.push({name:"Item"+i, mesh:mesh});
    });

    return items;
}