import './TrainLoaderImages.css'

const TrainLoaderImages = () => {
  return (
	<div className="search-results__loading">
		<div className="img-loader-container">
		<img 
			src="/fe-2-diplom/img/line.png" 
			alt="Track" 
			className="track-image" 
		/>
		<div className="train-image-wrapper">
			<img 
			src="/fe-2-diplom/img/train.png" 
			alt="Train" 
			className="train-image" 
			/>
		</div>
		</div>
	</div>
  );
};

export default TrainLoaderImages;