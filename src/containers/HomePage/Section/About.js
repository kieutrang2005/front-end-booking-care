import React, { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";

class About extends Component {
  render() {
    return (
      <>
        <div className="section-about section-share">
          <div className="section-about-header">Truyền thông nói về Yuisan</div>
          <div className="section-about-content">
            <div className="content-left">
              <iframe
                width="100%"
                height="400px"
                src="https://www.youtube.com/embed/6TbDl2xpCGs"
                title="[Bản Lồng Tiếng] Shin - Cậu Bé Bút Chì: Huyền thoại vẫy gọi! Hiệp sĩ lợn: Trận đại chiến 3 phút"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
            <div className="content-right">
              <p>
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Accusamus incidunt officiis modi at illum. Eos dolorum iure
                rerum. Iure, fugiat. Fugit labore quibusdam fuga? Voluptatem?
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Cum
                rerum harum hic nobis a dolorem tempore perferendis ratione
                sapiente qui.
              </p>
            </div>
          </div>
        </div>
      </>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    isLoggedIn: state.user.isLoggedIn,
    lang: state.app.language,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(About);
