import React, { useEffect, useState } from 'react';

const HtmlContent = ({ content, status, characters }) => {
    const [adjustedCharacters, setAdjustedCharacters] = useState(characters);

    useEffect(() => {
        const handleResize = () => {
            let newCharacters = characters;
            if (window.innerWidth < 600) {
                newCharacters = characters;
            } else if (window.innerWidth < 1200) {
                newCharacters -= 40;
            } else if (window.innerWidth < 1400) {
                newCharacters -= 80;
            }
            setAdjustedCharacters(newCharacters);
        };

        handleResize();
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [characters]);

    const extractFirstParagraph = (html) => {
        const div = document.createElement('DIV');
        div.innerHTML = html;
        const firstParagraph = div.querySelector('p,h1,h2,h3,h4,h5,h6,span,ul,li');

        if (firstParagraph) {
            const textContent = firstParagraph.textContent;

            if (textContent.length > adjustedCharacters) {
                const trimmedText = textContent.slice(0, adjustedCharacters) + '...';
                firstParagraph.textContent = trimmedText;
            }

            return firstParagraph.outerHTML;
        }

        return '';
    };

    if (!status) {
        return <div dangerouslySetInnerHTML={{ __html: content }} />;
    }

    const firstParagraphHtml = extractFirstParagraph(content);

    return (
        <div dangerouslySetInnerHTML={{ __html: firstParagraphHtml }} />
    );
};

export default HtmlContent;
