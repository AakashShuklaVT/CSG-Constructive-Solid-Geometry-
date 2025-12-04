import * as THREE from 'three'
import { CSG } from 'three-csg-ts';
import Experience from "../Experience";

export default class CSGTesting {
    constructor() {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.setupCSGMeshes()
        this.performCSG()
    }

    setupCSGMeshes() {
        this.wall = new THREE.Mesh(
            new THREE.BoxGeometry(7, 3.5, 0.5),
            new THREE.MeshStandardMaterial({ color: 0xffffff })
        )

        this.window = new THREE.Mesh(
            new THREE.BoxGeometry(1.5, 1.5, 0.5),
            new THREE.MeshStandardMaterial({ color: 0x00ffff })
        )
    }

    performCSG() {
        this.subResult = CSG.subtract(this.wall, this.window);
        this.uniResult = CSG.union(this.wall, this.window);
        this.intRes = CSG.intersect(this.wall, this.window);
        this.scene.add(this.subResult)
    }
}