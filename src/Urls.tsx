import React, { FC } from "react";

interface IUrls {
	urls: string[];
}

const Urls: FC<IUrls> = ({ urls }) => (
	<div>
		{urls.map((url, idx) => (
			<h1 key={idx}>{url}</h1>
		))}
	</div>
);

Urls.whyDidYouRender = true;

export default Urls;
