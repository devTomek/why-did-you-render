import React, { FC, useState, useEffect } from "react";
import Urls from "./Urls";

const App: FC = () => {
	const initialUrls = ["url1", "url2"];
	const [urls, setUrls] = useState(initialUrls);

	useEffect(() => {
		setTimeout(() => {
			setUrls(["url4"]);
		}, 1000);
	}, []);

	return (
		<div>
			<Urls urls={urls} />
		</div>
	);
};

App.whyDidYouRender = true;

export default App;
