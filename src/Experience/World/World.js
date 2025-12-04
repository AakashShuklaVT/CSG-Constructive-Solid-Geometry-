import { CSG } from 'three-csg-ts'
import Experience from '../Experience.js'
import Environment from './Environment.js'
import CSGTesting from './CSGTesting.js'

export default class World
{
    constructor()
    {
        this.experience = new Experience()
        this.scene = this.experience.scene
        this.resources = this.experience.resources

        // Wait for resources
        this.resources.on('ready', () =>
        {
            this.csg = new CSGTesting()
            this.environment = new Environment()
        })
    }

    update()
    {
        
    }
}