import React from "react";

const FanContentNotice = ({ darkMode }) => (
    <p
        className={`mt-4 max-w-xl text-xs text-center ${
            darkMode ? "text-gray-400" : "text-gray-600"
        }`}
    >
        Scry &amp; Survive is unofficial Fan Content permitted under the{" "}
        <a
            href="https://company.wizards.com/en/legal/fancontentpolicy"
            target="_blank"
            rel="noreferrer"
            className="underline"
        >
            Fan Content Policy
        </a>
        . Not approved/endorsed by Wizards. Portions of the materials used are
        property of Wizards of the Coast. ©Wizards of the Coast LLC.
    </p>
);

export default FanContentNotice;
