import { Popover } from "radix-ui";
import "./styles.css";

export default function PopoverDemo () {
    return (
        <>
        <Popover.Root>
            <Popover.Trigger className="PopoverTrigger">
                Clique aqui
            </Popover.Trigger>
            <Popover.Portal>
                <Popover.Content className="PopoverContent ">
                    Jesus é rei e voltará em breve!
                    <Popover.Arrow className="PopoverArrow"/>
                </Popover.Content>
            </Popover.Portal>
        </Popover.Root>
        </>
    )
}