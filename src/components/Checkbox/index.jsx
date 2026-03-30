import { Checkbox } from "radix-ui";
import { CheckIcon } from "@radix-ui/react-icons"
import "./styles.css"

export default function CheckboxDemo({texto}) {
    return (
        <form>
		<div style={{ display: "flex", alignItems: "center", paddingBottom:"10px"}}>
			<Checkbox.Root className="CheckboxRoot" defaultChecked id="c1">
				<Checkbox.Indicator className="CheckboxIndicator">
					<CheckIcon style={{color: "#fff"}} />
				</Checkbox.Indicator>
			</Checkbox.Root>
			<label className="Label" htmlFor="c1">
				{texto}
			</label>
		</div>
	</form>
    )
}