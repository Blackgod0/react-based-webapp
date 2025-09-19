import React from 'react';

const IndustriesPage = () => {
  return (
    <div
      className="d-flex align-items-center justify-content-start text-white"
      style={{
        backgroundImage: `url('https://www.google.com/imgres?q=workers%20worked%20on%20industry%20background%20image&imgurl=https%3A%2F%2Fthumbs.dreamstime.com%2Fb%2Fworkers-man-woman-standing-happy-together-engineer-team-teamwork-heavy-metal-industry-robotwelding-arm-background-276744580.jpg&imgrefurl=https%3A%2F%2Fwww.dreamstime.com%2Fphotos-images%2Findustrial-workers-together.html%3Fpg%3D5&docid=4rLVdZb0-o9avM&tbnid=z4DfvRttfKd29M&vet=12ahUKEwiWhPvjsOOMAxX3UGcHHTtuMww4ChAzegQIJBAA..i&w=800&h=533&hcb=2&ved=2ahUKEwiWhPvjsOOMAxX3UGcHHTtuMww4ChAzegQIJBAA')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        height: '65vh',
        position: 'relative',
      }}
    >
      {/* Overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 1 }}
      ></div>

      {/* Text Content */}
      <div
        className="container position-relative"
        style={{ zIndex: 2 }}
      >
        <div className="row">
          <div className="col-12 col-md-10 col-lg-8">
            <h1 className="display-4 fw-bold">Industries</h1>
            <p className="lead">
              We draw on our deep industry knowledge and experience to help you identify
              heart-of-business issues, and deliver end-to-end business transformation specific
              to the needs and opportunities of your industry.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndustriesPage;
