import styles from "./ProfileHighlights.module.css";

export default function ProfileHighlights() {
  return (
    <section className={styles.section}>
      <div className={styles.marker} />
      <div className={styles.grid}>
        <div>
          <p className={styles.heading}>CURRENTLY</p>
          <div className={`${styles.copy} ${styles.currentCopy}`}>
            <p>
              Looking for a <em>Summer 2027 internship</em> and a{" "}
              <em>2027-28 fellowship</em> at the intersection of tech and government.
            </p>
            <p>
              Doing a{" "}
              <a
                href="https://www.heinz.cmu.edu/programs/public-policy-management-master/washington-dc"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Master of Science in Public Policy and Management
              </a>{" "}
              with a focus on AI and Technology at Carnegie Mellon University.
            </p>
            <p>
              Interning with the{" "}
              <a
                href="https://www.alleghenycounty.us/Services/Human-Services-DHS/DHS-Offices/Area-Agency-on-Aging"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Allegheny County Area Agency on Aging
              </a>{" "}
              and the{" "}
              <a
                href="https://consumerfed.org/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Consumer Federation of America
              </a>
              .
            </p>
          </div>
        </div>

        <div>
          <p className={styles.heading}>PREVIOUSLY</p>
          <div className={styles.copy}>
            <p>
              Graduated from{" "}
              <a
                href="https://uwaterloo.ca/future-students/programs/management-engineering"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Management Engineering
              </a>{" "}
              at the University of Waterloo.
            </p>
            <p>
              Worked at the{" "}
              <a
                href="https://democrats.org/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Democratic National Committee
              </a>
              ,{" "}
              <a
                href="https://scale.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Scale AI
              </a>
              ,{" "}
              <a
                href="https://www.bdc.ca/en/bdc-capital/venture-capital/funds/deep-tech-venture-fund"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                BDC
              </a>
              ,{" "}
              <a
                href="https://www.zynga.com/games/words-with-friends-2/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Zynga
              </a>
              ,{" "}
              <a
                href="https://www.roblox.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Roblox
              </a>
              ,{" "}
              <a
                href="https://kpmg.com/us/en/capabilities-services/tax-services/tax-function-transformation-technology-and-innovation/tax-reimagined/ignition-tax.html"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                KPMG
              </a>
              ,{" "}
              <a
                href="https://www.tribalscale.com/"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                TribalScale
              </a>
              , and the{" "}
              <a
                href="https://www.ontario.ca/page/ontario-digital-service"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
              >
                Ontario Digital Service
              </a>
              .
            </p>
            <p>
              Designed products for The Pregnancy Center, Jump Math, and
              Kitchener Waterloo Community Fridge.
            </p>
          </div>
        </div>
      </div>
      <div className={styles.rule} />
    </section>
  );
}
