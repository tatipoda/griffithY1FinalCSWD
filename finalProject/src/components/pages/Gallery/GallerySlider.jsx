import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css";
import styles from "./Gallerry.module.css";
import { useContext } from 'react';
import {GalleryContext} from './GalleryProvider';

function GallerySlider() {
    // Get active tab and photos from gallery context
  const{activeTab, setActiveTab, sliderPhotos, trainersPhotos} = useContext(GalleryContext);

  return (
    <main>
      <section className={styles.content}>
          <div className={styles.contentInner}>
            {/* Category tab */}
            <div className={styles.tabsContainer}>
              <button
                className={`${styles.tab} ${activeTab === "All" ? styles.active : ""}`}
                onClick={() => setActiveTab("All")}
              >
                All
              </button>
              <button
                className={`${styles.tab} ${activeTab === "Gym floor" ? styles.active : ""}`}
                onClick={() => setActiveTab("Gym floor")}
              >
                Gym floor
              </button>
              <button
                className={`${styles.tab} ${activeTab === "Classes" ? styles.active : ""}`}
                onClick={() => setActiveTab("Classes")}
              >
                Classes
              </button>
              <button
                className={`${styles.tab} ${activeTab === "Trainers" ? styles.active : ""}`}
                onClick={() => setActiveTab("Trainers")}
              >
                Trainers
              </button>
            </div>

            <div className="galleryContainer">
              {/* Apply trainers specific class */}
              <div className={`${activeTab === "Trainers" ? 'sliderTrainers': ''}`}>
                {activeTab === "Trainers" ? (
                  // Trainers slider, 3 slides per page
                  <Splide
                  options={{
                type   : 'loop',
                perPage: 3,
                focus  : 'center',
                padding: '5%',  
                gap: '1.5rem',
                pagination: true,
                arrows: true, 
                // Collapse to 2 slides per page on smaller screen
                 breakpoints:{
                    1000:{
                       padding:'0%',
                      gap:'0rem',
                      arrows:false,
                      perPage: 2
                    }
                  }
                 }}>
                   {trainersPhotos.map((photo) => (
                  <SplideSlide key={photo.id}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                    />
                  </SplideSlide>
                ))}
                
                  </Splide>

                ):
                // Default slider, 1 slide per page
                   <Splide
                options={{
                  type: "loop",
                  focus:'center',
                  perPage: 1,
                  gap:'1.5rem',
                  pagination: true,
                  arrows: true,
                  padding: '20%',
                  // Remove paddings, arrows on smaller screen
                  breakpoints:{
                    1000:{
                      padding:'0%',
                      gap:'0rem',
                      arrows:false,
                    }
                  }
                 }}>
                {sliderPhotos.map((photo) => (
                  <SplideSlide key={photo.id}>
                    <img
                      src={photo.src}
                      alt={photo.alt}
                    />
                  </SplideSlide>
                ))}
              </Splide>}
           


              </div>
            </div>
          </div>

      </section>
    </main>
  );
}

export default GallerySlider;
