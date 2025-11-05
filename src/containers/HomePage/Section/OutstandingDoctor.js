import React, { Component } from "react";
import { connect } from "react-redux";
import { FormattedMessage } from "react-intl";
import Slider from "react-slick";
// import S3 from "../../../assets/images/S3.jpg";
import * as actions from "../../../store/actions";
import { LANGUAGES } from "../../../utils";
import { Redirect } from "react-router-dom";
import { push } from "connected-react-router";
import { withRouter } from "react-router";

class OutstandingDoctor extends Component {
  constructor(props) {
    super(props);
    this.state = {
      arrDoctors: [],
    };
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    if (prevProps.topDoctorsRedux !== this.props.topDoctorsRedux) {
      this.setState({
        arrDoctors: this.props.topDoctorsRedux,
      });
    }
  }

  componentDidMount() {
    this.props.loadTopDoctors();
  }

  handleViewDetailDoctor = (doctor) => {
    console.log("yui check doctor: ", doctor);
    this.props.history.push(`/detail-doctor/${doctor.id}`);
  };

  render() {
    let allDoctors = this.state.arrDoctors;
    let { lang } = this.props;
    return (
      <>
        <div className="section-share section-outstanding-doctor">
          <div className="section-container">
            <div className="section-header">
              <span className="tittle-section">
                <FormattedMessage id={"homepage.outstanding-doctor"} />
              </span>
              <button className="btn-section">
                <FormattedMessage id={"homepage.more-infor"} />
              </button>
            </div>
            <div className="section-body">
              <Slider {...this.props.settings}>
                {allDoctors &&
                  allDoctors.length > 0 &&
                  allDoctors.map((item, index) => {
                    let imageBase64 = "";
                    if (item.image) {
                      imageBase64 = new Buffer(item.image, "base64").toString(
                        "binary"
                      );
                    }
                    let nameVi = `${item.positionData.valueVi},${item.lastName} ${item.firstName} `;
                    let nameEn = `${item.positionData.valueEn}, ${item.firstName} ${item.lastName}`;
                    return (
                      <div
                        className="img-customize"
                        key={index}
                        onClick={() => this.handleViewDetailDoctor(item)}
                      >
                        <div className="customize-border">
                          <div className="outer-bg">
                            <img src={imageBase64} alt="" className="avarta" />
                          </div>
                          <div className="position text-center">
                            <div>{lang === LANGUAGES.VI ? nameVi : nameEn}</div>
                            <div>Thần kinh tọa 1</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
    topDoctorsRedux: state.admin.topDoctors,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    loadTopDoctors: () => dispatch(actions.fetchTopDoctor()),
  };
};

export default withRouter(
  connect(mapStateToProps, mapDispatchToProps)(OutstandingDoctor)
);
