import { SKILLS } from "../constants"
import {motion} from "framer-motion"

const containerVariants ={
    hidden : {opacity:0, y: 20},
    visible: {
        opacity: 1,
        y: 0,
        transition:{
            duration: 1,
            staggerChildren:0.1,
        },
    },
}

const itemVariants ={
    hidden:{ opacity: 0, x:-20},
    visible: {opacity: 1, x: 0, transition: { duration : 0.5} }
}
const Skills = () => {
    return (
        <div className="container mx-auto border-b border-neutral-800 px-6 py-20" id="skills">
            <h2 className="mb-12 text-center text-5xl font-semibold text-white">Skills</h2>
            <motion.div 
            initial="hidden"
            whileInView="visible"
            variants={containerVariants}
            viewport={{once:true}}
            className="mx-2 flex flex-col rounded-xl bg-gradient-to-b from-neutral-950 to-black px-4 py-10 lg:px-20">
                {SKILLS.map((skill,index) => (
                    <motion.div 
                    variants={itemVariants}
                    key={index} className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-800 p-4 transition hover:border-cyan-400/40">
                        <div className="flex items-center">
                            {skill.icon}
                            <h3 className="px-6 text-xl lg:text-3xl">{skill.name}</h3>
                        </div>
                        <div className="text-md border-b-2 border-cyan-400 font-semibold lg:text-xl">
                            <span>{skill.experience}</span>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>

    )

}

export default Skills
