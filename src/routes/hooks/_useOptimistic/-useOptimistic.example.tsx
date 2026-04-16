import { startTransition, useOptimistic, useState } from "react"
import { CollapsibleReadme } from "../_useState/-CollapsibleReadme"
import useOptimisticReadme from "./README.md?raw"

export function UseOptimisticExample() {
    const [isLiked, setIsLiked] = useState(false);
    const [optimisticIsLiked, setOptimisticIsLiked] = useOptimistic(isLiked);

    const [isLikedFailing] = useState(false);
    const [optimisticFailing, setOptimisticFailing] = useOptimistic(isLikedFailing);

    function handleClick() {
        startTransition(async () => {
            const newValue = !optimisticIsLiked
            setOptimisticIsLiked(newValue);
            const updatedValue = await new Promise<boolean>(resolve => setTimeout(() => resolve(newValue), 1000));

            setIsLiked(updatedValue);
        });
    }

    function handleClickFailingRequest() {
        startTransition(async () => {
            const newValue = !optimisticFailing;
            setOptimisticFailing(newValue);

            try {
                await new Promise<boolean>((_, reject) =>
                    setTimeout(() => reject(new Error("Server weigerde de like")), 1000),
                );
            } catch {
                // isLikedFailing blijft ongewijzigd → useOptimistic zet de UI terug naar die waarde
            }
        });
    }

    return (
        <div>
            <CollapsibleReadme useStateReadme={useOptimisticReadme} />
            <section style={{ marginBottom: "1.5rem" }}>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>Succesvolle request</h3>
                <p>Dit is de &quot;echte&quot; value die we uiteindelijk weer terug krijgen van de server: {isLiked ? "Liked" : "Not liked"}</p>
                <button type="button" onClick={handleClick}>
                    {optimisticIsLiked ? "❤️ Unlike" : "🤍 Like"}
                </button>
            </section>
            <section>
                <h3 style={{ fontSize: "1rem", marginBottom: "0.5rem" }}>Request faalt (rollback naar isLiked)</h3>
                <p>
                    Echte value blijft: {isLikedFailing ? "Liked" : "Not liked"} — na de fout springt de knop terug
                    naar die waarde.
                </p>
                <button type="button" onClick={handleClickFailingRequest}>
                    {optimisticFailing ? "❤️ Unlike (faalt)" : "🤍 Like (faalt)"}
                </button>
            </section>
        </div>
    )
}