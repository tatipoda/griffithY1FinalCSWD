import styles from "./Gallerry.module.css";
import { useContext } from 'react';
import {GalleryContext} from './GalleryProvider';

function GalleryGrid(){
  // Get active tab and photos from gallery context
  const{activeTab, sliderPhotos, trainersPhotos} = useContext(GalleryContext);

  return(
    <main>
        <section className={styles.gridPhotos}>
        <div className={styles.gridPhotosInner}>
          <h3 className={styles.gridTitle}> Browse All Photos </h3>
          <div className={`${activeTab ==="Trainers" ? `${styles.trainers} ${styles.grid}` : `${styles.grid}`}`}>
           
            {activeTab === "Trainers" ? (
            // Trainers tab, all photos displayed vertically 
            trainersPhotos.map(photo => 
            <img key = {photo.id} src={photo.src} alt={photo.alt} 
            className={`${styles.gridPhoto}  ${styles.gridPhotoVertical}`} />)
            ): 
            // Default tab, wide class for the photos set as wide:true
            sliderPhotos.map(photo => 
            <img key = {photo.id} src={photo.src} alt={photo.alt} 
            className={`${styles.gridPhoto} ${photo.wide ? styles.gridPhotoWide : ''}`} />)}
          </div>
        </div>
      </section>
    </main>

  );


}
export default GalleryGrid;