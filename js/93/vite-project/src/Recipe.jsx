import { useState } from 'react';

export default function Recipe() {
    const [pictureShowing, togglePicture] = useState(true);

    return (
        <>
            <h2>Recipes</h2>
            {pictureShowing ? <div>The Picture Showing</div> : null}
            <br />
            <button onClick={() => togglePicture(!pictureShowing)}>
                {pictureShowing ? 'Hide Picture' : 'Show Picture'}</button>

        </>
    );
}
