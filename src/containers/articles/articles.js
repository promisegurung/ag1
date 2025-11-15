import React from "react";
import styles from "./articles.module.css";
import articleOne from '../../assets/article1.jpg'
import articleTwo from '../../assets/article2.jpg'
import articleThree from '../../assets/article3.jpg'

export default () => (
    <div className={styles.articlesContainer}>
        <h2>Need Inspiration?</h2>
        <div className={styles.threeArticles}>
            <div className={styles.article}>
                {/* <img src={articleOne} /> */}
                <div className={styles.articleOne}></div>
                <h3>Article One</h3>
                <p>
                    Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
                    alienum. Mea illum debet altera inermis vim. Eum in eros civibus
                    platonem, mea doctus placerat.
        </p>
                <span className="readMore">Read More</span>
            </div>
            <div className={styles.article}>
                {/* <img src={articleTwo} /> */}
                <div className={styles.articleTwo}></div>
                <h3>Article Two</h3>
                <p>
                    Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
                    alienum. Mea illum debet altera inermis vim. Eum in eros civibus
                    platonem, mea doctus placerat.
        </p>
                <span className="readMore">Read More</span>
            </div>
            <div className={styles.article}>
                {/* <img src={articleThree} /> */}
                <div className={styles.articleThree}></div>
                <h3>Article Three</h3>
                <p>
                    Lorem ipsum dolor sit amet, cum probo velit et. Nec ad tota alterum
                    alienum. Mea illum debet altera inermis vim. Eum in eros civibus
                    platonem, mea doctus placerat.
        </p>
                <span className="readMore">Read More</span>
            </div>
        </div>
    </div>
);
