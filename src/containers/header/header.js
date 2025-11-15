import React from 'react'
import styles from './header.module.css'
import logoSVG from '../../assets/aglogo.svg'

export default () =>
    <div className={styles.fixedContainer}>
        <div className={styles.gridContainer}>
            <img className={styles.logoContainer} src={logoSVG} />
            <div className={styles.navigationContainer}>
                <p>Projects</p>
                <p>Services</p>
                <p>About</p>
                <p>Blog</p>
            </div>
            <div className={styles.buttonsContainer}>
                <span className={styles.contactButton}>CONTACT US</span>
                <span className={styles.quotationButton}>GET A QUOTATION</span>
            </div>
        </div>
    </div>