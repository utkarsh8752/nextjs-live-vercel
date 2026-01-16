export async function getServerSideProps() {
    return {
        props: { timestamp: new Date().toLocaleTimeString() },
    };
}
export default function propsDemo({ timestamp }) {
    return (
        <div>
            <h1>Server side Props demo page</h1>
            <p>last updated:{timestamp}</p>
        </div>
    );
}