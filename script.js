const main = React.createElement('div', {className: 'card'}, 
    React.createElement('img', {className: 'card-image', src: 'https://i.pinimg.com/736x/4e/c2/66/4ec2662183d3c787d5fdc76aa4a78f29.jpg', alt: 'Placeholder Image'}),
    React.createElement('h1', {className: 'card-title'}, 'Tony Stark'),
    React.createElement('p', {className: 'card-description'}, 'Genius. Billionaire. Philanthropist.'),
    React.createElement('button', {className: 'card-button'}, 'Know More'),
    React.createElement('h4', {className: 'card-info'}, '$12.4 Billion')
);

const root = ReactDOM.createRoot(document.querySelector('.root'));
root.render(main);