import React, { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import Slider from "react-slick";
import S4 from "../../../assets/images/S4.jpg";

class HandleBook extends Component {
  render() {
    return (
      <>
        <div className="section-HandleBook section-share">
          <div className="section-container">
            <div className="section-header">
              <span className="tittle-section">Cẩm nang</span>
              <button className="btn-section">XEM THÊM</button>
            </div>
            <div className="section-body">
              <Slider {...this.props.settings}>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4 className="nhonho">Cơ xương khớp 1</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 2</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 3</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 4</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 5</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 6</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 7</h4>
                </div>
                <div className="img-customize">
                  <img src={S4} alt="" />
                  <h4>Cơ xương khớp 8</h4>
                </div>
              </Slider>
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

export default connect(mapStateToProps, mapDispatchToProps)(HandleBook);
