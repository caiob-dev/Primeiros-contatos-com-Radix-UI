import { Switch } from "radix-ui";
import "./styles.css";

export default function SwitchDemo({text1, text2}) {
  return (
    <form>
      <div style={{ display: "flex", alignItems: "center" }}>
         <Switch.Root className="SwitchRoot" id="opcao">
          <Switch.Thumb className="SwitchThumb" />
        </Switch.Root>

       <label
          className="Label"
          htmlFor="airplane-mode"
        >
        {text1}
        </label>
       
        <Switch.Root className="SwitchRoot" id="opcao">
          <Switch.Thumb className="SwitchThumb" />
        </Switch.Root>

         <label
          className="Label"
          htmlFor="airplane-mode"
        >
          {text2}
        </label>
      </div>
       
    </form>
  );
}
