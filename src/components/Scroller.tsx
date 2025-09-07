import "./Scroller.css";
export default function MultipleScrollers({
    logos,
    style = {}
}: {
    logos: string[],
    style?: React.CSSProperties
}) {
    return (
        <div className="scroller">
            <div className="scroller_inner">
                {logos.concat(logos).map((src, index) => (
                    <img
                        className="scrollimg"
                        style={style} // ✅ now always an object
                        src={src}
                        key={index}
                        alt="skill_badge"
                        loading="lazy"
                    />
                ))}
            </div>
        </div>
    );
}
