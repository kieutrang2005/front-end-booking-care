import React, { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import Slider from "react-slick";
import S2 from "../../../assets/images/S2.jpg";
class medicalFacility extends Component {
  render() {
    return (
      <>
        <div className="section-medical-facility section-share">
          <div className="section-container">
            <div className="section-header">
              <span className="tittle-section">Cơ sở y tế nổi bật</span>
              <button className="btn-section">TÌM KIẾM</button>
            </div>
            <div className="section-body">
              <Slider {...this.props.settings}>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 1</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 2</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 3</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 4</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 5</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 6</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 7</h4>
                </div>
                <div className="img-customize">
                  <img src={S2} alt="" />
                  <h4>Hệ thống y tế Thu Cúc 8</h4>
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
  };
};

const mapDispatchToProps = (dispatch) => {
  return {};
};

export default connect(mapStateToProps, mapDispatchToProps)(medicalFacility);
