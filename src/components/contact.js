import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <StyledContact id='contact'>
        <div className="text-box">
            <h1>Contact 👋</h1>
            <p className="desc">
                Search movies, TV shows and cartoons, powered by the OMDB API.<br/>
                <span>📧 E-mail: <a href="mailto:yousefMBafa@outlook.com">yousefMBafa@outlook.com</a></span>
            </p>
        </div>

        <div className="icons">
            <h2>Find me on:</h2>
            <motion.div className="icon" whileHover={{scale: 1.2}}>  
                <a href='https://www.linkedin.com/in/yousef-bafayad-9417991b3/'><FontAwesomeIcon transform="grow-10" icon={faLinkedin}/></a>
                <a href='https://github.com/cablooo'><FontAwesomeIcon transform="grow-10" icon={faGithub}/></a>
            </motion.div>
        </div>

        <div className="footer">
            <h3>Movie data provided by <a href="https://www.omdbapi.com/">OMDb API</a></h3>
            <h4>Built by <a href="https://cablooo.github.io/cablo/">Yousef Bafayad</a></h4>
        </div>
    </StyledContact>
  )
}

const StyledContact = styled(motion.div)`
    display: grid;
    grid-template-columns: repeat(2, minmax(250px, 1fr));
    gap: 3rem;
    padding: 0 5rem 3rem;
    min-height: 30vh;

    a {
        text-decoration: underline;
    }

    .text-box {
        p {
            width: 60%;
        }
    }

    .icons {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: flex-end;

        .icon {
            display: flex;
            gap: 1rem;
            flex-direction: column;
            height: 60%;
        }

        svg {
            cursor: pointer;
        }
    }

    .footer {
        grid-column: 1 / span 2;
        text-align: center;
    }

    
`

export default Contact