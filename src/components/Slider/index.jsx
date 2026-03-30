import { Slider } from "radix-ui";
import "./styles.css";

export default function SliderDemo () {
    return (
	<form>
		<Slider.Root className="SliderRoot" defaultValue={[0]} max={100} step={1}>
			<Slider.Track className="SliderTrack">
				<Slider.Range className="SliderRange" />
			</Slider.Track>
			<Slider.Thumb className="SliderThumb" aria-label="Volume" />
		</Slider.Root>
	</form>
);
}