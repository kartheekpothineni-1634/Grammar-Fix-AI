const inputText =
    document.getElementById("inputText");

const outputText =
    document.getElementById("outputText");

const fixBtn =
    document.getElementById("fixBtn");

const clearBtn =
    document.getElementById("clearBtn");

const copyBtn =
    document.getElementById("copyBtn");

const status =
    document.getElementById("status");

const wordCount =
    document.getElementById("wordCount");

const language =
    document.getElementById("language");



/* WORD COUNT */

function updateWordCount() {

    const text =
        inputText.value.trim();

    let count = 0;

    if (text.length > 0) {

        count =
            text.split(/\s+/).length;
    }

    wordCount.textContent =
        `${count} word${count === 1 ? "" : "s"}`;
}


inputText.addEventListener(
    "input",
    updateWordCount
);



/* FIX GRAMMAR */

fixBtn.addEventListener(
    "click",
    async function () {

        const text =
            inputText.value.trim();


        if (!text) {

            status.textContent =
                "Please enter some text first.";

            return;
        }


        fixBtn.disabled = true;

        status.textContent =
            "Checking your text with LanguageTool...";


        try {

            const formData =
                new URLSearchParams();


            formData.append(
                "text",
                text
            );


            formData.append(
                "language",
                language.value
            );


            formData.append(
                "enabledOnly",
                "false"
            );


            /*
             * LanguageTool public checking endpoint.
             * No API key is required for this request.
             */

            const response =
                await fetch(
                    "https://api.languagetool.org/v2/check",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/x-www-form-urlencoded"
                        },

                        body: formData
                    }
                );


            if (!response.ok) {

                throw new Error(
                    "LanguageTool request failed"
                );
            }


            const data =
                await response.json();


            let correctedText =
                text;


            /*
             * Apply corrections from the end
             * of the sentence toward the beginning.
             * This prevents character offsets
             * from changing.
             */

            const matches =
                data.matches
                    .filter(
                        match =>
                            match.replacements &&
                            match.replacements.length > 0
                    )
                    .sort(
                        (a, b) =>
                            b.offset - a.offset
                    );


            for (const match of matches) {

                const replacement =
                    match.replacements[0].value;


                correctedText =
                    correctedText.slice(
                        0,
                        match.offset
                    )
                    +
                    replacement
                    +
                    correctedText.slice(
                        match.offset +
                        match.length
                    );
            }


            outputText.value =
                correctedText;


            if (matches.length === 0) {

                status.textContent =
                    "✓ No grammar or spelling mistakes found.";

            } else {

                status.textContent =
                    `✓ ${matches.length} correction(s) applied.`;
            }


        } catch (error) {

            console.error(error);


            outputText.value = "";


            status.textContent =
                "Unable to connect to LanguageTool. Please check your internet connection and try again.";
        }


        fixBtn.disabled = false;
    }
);



/* CLEAR */

clearBtn.addEventListener(
    "click",
    function () {

        inputText.value = "";

        outputText.value = "";

        status.textContent = "";

        updateWordCount();
    }
);



/* COPY */

copyBtn.addEventListener(
    "click",
    async function () {

        const text =
            outputText.value;


        if (!text) {

            status.textContent =
                "There is no corrected text to copy.";

            return;
        }


        try {

            await navigator.clipboard.writeText(
                text
            );


            status.textContent =
                "✓ Corrected text copied.";

        } catch (error) {

            status.textContent =
                "Could not copy the text.";
        }
    }
);


/* INITIAL WORD COUNT */

updateWordCount();