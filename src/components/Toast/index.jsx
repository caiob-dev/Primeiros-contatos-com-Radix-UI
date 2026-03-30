import { useState } from "react";
import "./styles.css";
import { Toast } from "radix-ui";
import close from "./close.svg";
import verify from "./verify.svg";


export default function ToastDemo () {
        const [open, setOpen] = useState(false);
	return (
		<Toast.Provider swipeDirection="right">
			<button
				className="Button large violet"
				onClick={() => {
					setOpen(true);
				}}
			>
				Adicionar Produto
			</button>

			<Toast.Root className="ToastRoot" open={open} onOpenChange={setOpen}>
                <button>
                    <img src={verify}/>
                </button>
				<Toast.Title className="ToastTitle">Produto adicionado no carrinho!</Toast.Title>
				<Toast.Description asChild>
				</Toast.Description>
				<Toast.Action
					className="ToastAction"
					asChild
					altText="Goto schedule to undo"
				>
					<button className="close">
                        <img src={close}/></button>
				</Toast.Action>
			</Toast.Root>
			<Toast.Viewport className="ToastViewport" />
		</Toast.Provider>
	);
};
    