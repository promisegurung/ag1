import React from 'react'
import styles from './serviceBanner.module.css'

export default () =>
    <div className={styles.bannerContainer}>
        <div>
            <h1 style={{ color: "white" }}>Packages tailored to your needs</h1>
            <span style={{ color: "white" }}>View Our Services</span>
        </div>
    </div>