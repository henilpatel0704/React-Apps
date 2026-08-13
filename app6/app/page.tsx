"use client";

import React, { useEffect, useState } from 'react';



export default function App() {
  const [data, setData] = useState<any>({});
  const githubUsername = 'your-github-username';
  const defaultName = 'Henil Patel';

  // this is the useEffect hook
  useEffect(() => {
    try {
      fetch(`https://api.github.com/users/${githubUsername}`)
        .then((res) => res.json())
        .then((data) => {
          setData(data);
        })
        .catch((err) => {
          console.log(err);
        });
    } catch (err) {
      console.log(err);
    } finally {
      console.log('API call successfull');
    }
  }, []);

  return (
    <div>
      <h1>GitHub API!</h1>
      <p>Name:- {data.name || defaultName}</p>
      <p>Bio:- {data.bio || 'No bio available'}</p>
      <p>
        GitHub Username:-{' '}
        <a href={`https://github.com/${data.login || githubUsername}`}>
          {data.login || githubUsername}
        </a>
      </p>
      <p>
        Twitter:-{' '}
        <a href={`https://twitter.com/${data.twitter_username || ''}`}>
          {data.twitter_username || 'Not available'}
        </a>
      </p>
    </div>
  );
}
