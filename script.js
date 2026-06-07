function simulate() {

    let frames =
        parseInt(document.getElementById("frames").value);

    let pages =
        document.getElementById("pages").value
        .split(" ")
        .map(Number);

    let algo =
        document.getElementById("algo").value;

    let output = "";

    let hits = 0;
    let faults = 0;

    if (algo === "fifo") {

        let memory = [];

        output += "FIFO ALGORITHM\n\n";

        pages.forEach(page => {

            if (memory.includes(page)) {

                hits++;

                output +=
                    "Page " + page +
                    " -> HIT\n";
            }

            else {

                faults++;

                if (memory.length < frames) {
                    memory.push(page);
                }

                else {
                    memory.shift();
                    memory.push(page);
                }

                output +=
                    "Page " + page +
                    " -> FAULT\n";
            }

            output +=
                "Frames : [" +
                memory.join(" ") +
                "]\n\n";
        });
    }

    else if (algo === "lru") {

        let memory = [];

        output += "LRU ALGORITHM\n\n";

        for (let i = 0; i < pages.length; i++) {

            let page = pages[i];

            if (memory.includes(page)) {

                hits++;

                memory.splice(
                    memory.indexOf(page),
                    1
                );

                memory.push(page);

                output +=
                    "Page " + page +
                    " -> HIT\n";
            }

            else {

                faults++;

                if (memory.length < frames) {
                    memory.push(page);
                }

                else {
                    memory.shift();
                    memory.push(page);
                }

                output +=
                    "Page " + page +
                    " -> FAULT\n";
            }

            output +=
                "Frames : [" +
                memory.join(" ") +
                "]\n\n";
        }
    }

    else if (algo === "optimal") {

        let memory = [];

        output += "OPTIMAL ALGORITHM\n\n";

        for (let i = 0; i < pages.length; i++) {

            let page = pages[i];

            if (memory.includes(page)) {

                hits++;

                output +=
                    "Page " + page +
                    " -> HIT\n";
            }

            else {

                faults++;

                if (memory.length < frames) {

                    memory.push(page);
                }

                else {

                    let replaceIndex = 0;
                    let farthest = -1;

                    for (let j = 0; j < memory.length; j++) {

                        let nextUse =
                            pages.slice(i + 1)
                            .indexOf(memory[j]);

                        if (nextUse === -1) {

                            replaceIndex = j;
                            break;
                        }

                        if (nextUse > farthest) {

                            farthest = nextUse;
                            replaceIndex = j;
                        }
                    }

                    memory[replaceIndex] = page;
                }

                output +=
                    "Page " + page +
                    " -> FAULT\n";
            }

            output +=
                "Frames : [" +
                memory.join(" ") +
                "]\n\n";
        }
    }

    output +=
        "\nTotal Page Hits : " +
        hits;

    output +=
        "\nTotal Page Faults : " +
        faults;

    document.getElementById("output")
        .innerText = output;
}